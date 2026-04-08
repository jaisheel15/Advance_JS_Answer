function debounceAsync(fn, delay) {
    let timer;
    let lastCancel;

    return function (...args) {
        if (lastCancel) {
            lastCancel(new Error('Debounced function call cancelled'));
        }
        clearTimeout(timer);
        return new Promise((resolve, reject) => {
            lastCancel = reject;

            timer = setTimeout(() => {
                fn.apply(this, args).then(resolve).catch(reject);
            }, delay);
        });
    }
}
