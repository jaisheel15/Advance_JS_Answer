const promise = new Promise((resolve, reject)=>{
    setTimeout(()=>{
        resolve("done");
    } , 1000);

})


// Run promises with a limit of N concurrent executions.

async  function limitConcurrency(tasks, limit){
    let i=0;

    let  result = []

    const runNext = () =>{
        if(i>= tasks.length()) return Promise.resolve()
        let current = i++
        return tasks[current]()
            .then(res => result[current] = res)
            .catch(err => result[current] = err)
            .then(runNext)
    } 

    const workers = Array.from({length:limit} , runNext)


    return  new Promise.all(workers).then(()=> result)
}