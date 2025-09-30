class HealthController {
    getHealth(req, res) {
        res.status(200).json({ status: 'OK' });
    }
}

module.exports = HealthController;