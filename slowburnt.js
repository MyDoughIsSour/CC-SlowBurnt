Game.registerMod("SlowBurnt", {
    init: function () {
        console.log("Slowly BurningTM");

function fib(n) {
    if (n <= 2) return 1;

    let a = 1;
    let b = 1;

    for (let i = 2; i < n; i++) {
        let next = a + b;
        a = b;
        b = next;
    }

    return b;
}

Game.Objects["Cursor"].getPrice = function() {
    return fib(this.amount)
};

Game.Objects["Grandma"].getPrice = function() {
    return Math.pow(2, this.amount)
    };

    }
});