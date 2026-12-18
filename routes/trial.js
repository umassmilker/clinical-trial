import express from 'express';

const router = express.Router();
router.get('/trial/', async (req, res) => {
    try {
        const id = req.params.id;

        const response = await fetch(
            `https://clinicaltrials.gov/api/v2/studies`
        );

        if (!response.ok) {
            return res.status(response.status).json({
                error: 'Trial not found'
            });
        }

        const data = await response.json();

        res.json(data);

    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: 'Unable to retrieve trial'
        });
    }
});
router.get('/trial/:id', async (req, res) => {
    try {
        const id = req.params.id;

        const response = await fetch(
            `https://clinicaltrials.gov/api/v2/studies/${id}`
        );

        if (!response.ok) {
            return res.status(response.status).json({
                error: 'Trial not found'
            });
        }

        const data = await response.json();

        res.json(data);

    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: 'Unable to retrieve trial'
        });
    }
});

export default router;
