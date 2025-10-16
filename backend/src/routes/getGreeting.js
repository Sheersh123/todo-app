const GREETINGS = [
    "Whalecome!",
    "All hands on deck!",
    "Charting the course ahead!",
    "Boom you are exposed"
];

module.exports = async (req, res) => {
    res.send({
        greeting: GREETINGS[ Math.floor( Math.random() * GREETINGS.length )],
    });
};