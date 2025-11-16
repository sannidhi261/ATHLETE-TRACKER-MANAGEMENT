const express = require('express');
const cors = require('cors');
require('dotenv').config();

const authRoutes = require('./routes/auth');
const athletesRoutes = require('./routes/athletes');
const coachesRoutes = require('./routes/coaches');
const dietRoutes = require('./routes/dietPlans');
const matchesRoutes = require('./routes/matches');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/auth', authRoutes);
app.use('/athletes', athletesRoutes);
app.use('/coaches', coachesRoutes);
app.use('/dietplans', dietRoutes);
app.use('/matches', matchesRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, ()=>console.log(`Server running on port ${PORT}`));
