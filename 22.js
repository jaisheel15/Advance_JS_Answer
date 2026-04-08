//So retries is  a int which is the total no of calls can be made
//for exponential delay 

async function retryWithBackoff(fn, retries, delay) {
    let currentDelay = delay;
    for (let i = 0; i <= retries; i++) {
        try {
            await fn();
        }
        catch (e) {
            if (i == retries) throw e;
        }
        await new Promise(resolve => setTimeout(resolve, currentDelay));
        currentDelay *= 2;
    }
}
