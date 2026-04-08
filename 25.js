function createSequentialQueue() {
    const current = Promise.resolve();

    return {
        add(taskFn) {
            const value = current.then(() => taskFn())
            const error = value.catch((err) => {
                console.error('Task failed:', err);
            });

            return value;
        }

    }
}