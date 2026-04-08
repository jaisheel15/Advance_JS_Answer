function settime(ms) {
    return new Promise((_, reject) => {
        setTimeout(() => {
            reject(new Error("Promise Rejected"))
        }, ms);
    })
}
function withTimeout(promise, ms) {
    return Promise.race([
        promise,
        settime(ms)
    ])
}