import Analytics from "../models/Analytics.js";

// GET analytics
export const getAnalytics = async (req, res) => {
  try {
    const data = await Analytics.findOne();
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// CREATE default analytics (first time setup)
export const createAnalytics = async (req, res) => {
  try {
    const exists = await Analytics.findOne();
    if (exists) return res.json(exists);

    const data = await Analytics.create({
      kpis: [
        { title: "Total Books", value: 12584, change: "+12.5%" },
        { title: "Active Members", value: 3456, change: "+8.1%" },
      ],
      topBooks: [
        { title: "Atomic Habits", borrowCount: 1245, rating: 4.9 },
        { title: "Deep Work", borrowCount: 1034, rating: 4.8 },
      ],
      activities: [
        "125 books borrowed today",
        "32 new members registered",
      ],
    });

    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// UPDATE KPI
export const updateKpi = async (req, res) => {
  try {
    const { kpiId } = req.params;

    const analytics = await Analytics.findOne();

    const kpi = analytics.kpis.id(kpiId);
    Object.assign(kpi, req.body);

    await analytics.save();

    res.json(analytics);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE KPI
export const deleteKpi = async (req, res) => {
  try {
    const { kpiId } = req.params;

    const analytics = await Analytics.findOne();
    analytics.kpis.pull(kpiId);

    await analytics.save();

    res.json(analytics);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ADD ACTIVITY
export const addActivity = async (req, res) => {
  try {
    const analytics = await Analytics.findOne();
    analytics.activities.unshift(req.body.activity);

    await analytics.save();

    res.json(analytics);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE ACTIVITY
export const deleteActivity = async (req, res) => {
  try {
    const { index } = req.params;

    const analytics = await Analytics.findOne();
    analytics.activities.splice(index, 1);

    await analytics.save();

    res.json(analytics);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};