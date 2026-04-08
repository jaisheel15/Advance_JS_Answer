function throttleAsync(fn, interval) {
    let timer;
    let lastTime = 0;
    let PendingCall;

    return function (...args) {
        const now = Date.now();
        let context = this;

        return new Promise((resolve, reject) => {
            if (now - lastTime >= interval) {
                lastTime = now;
                Promise.resolve(fn.apply(context, args)).then(resolve).catch(reject);
            }
            else {
                let PendingCall = { args, context, resolve, reject }
                if (!timer) {
                    let remainingTime = interval - (now - lastTime);
                    timer = setTimeout(() => {
                        let { args, context, resolve, reject } = PendingCall;
                        PendingCall = null;
                        lastTime = Date.now();
                        Promise.resolve(fn.apply(context, args)).then(resolve).catch(reject);
                        timer = null;
                    }, remainingTime)
                }
            }
        })
    }
}



function throttleAsync(fn, interval) {
    let lastTime=0;
    let lastCall;

    return function (...args) {
        let context = this

        return new Promise((resolve, reject) => {

            if(lastCall){
                lastCall(reject(new Error("All rejected")))
            }

            let now = Date.now();
            if (now - lastTime >= interval) {
                lastTime = now

                fn.apply(context, args).then(resolve).catch(resolve)
            }

        })
    }
}