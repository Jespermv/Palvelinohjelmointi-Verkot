const GREETINGS = [
    "Palvelinohjelmointi1",
    "Palvelinhojelmointi2",
    "Palvelinhojelmointi3",
];

module.exports = async (req, res) => {
    res.send({
        greeting: GREETINGS[ Math.floor( Math.random() * GREETINGS.length )],
    });
};
