function selectFood() {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Food Selected");
            resolve();
        }, 1000);
    });
}

function prepareFood() {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Food Prepared");
            resolve();
        }, 1000);
    });
}

function deliverFood() {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Food Delivered");
            resolve();
        }, 1000);
    });
}

selectFood()
    .then(() => {
        return prepareFood();
    })
    .then(() => {
        return deliverFood();
    })
    .then(() => {
        console.log("Order Completed");
    })
    .catch((err) => {
        console.log(err);
    });