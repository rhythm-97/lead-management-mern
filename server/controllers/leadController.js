const Lead = require("../models/Lead");

const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const pickFields = (body) => {
  const { name, email, phone, source, status, notes } = body;
  return { name, email, phone, source, status, notes };
};

const notFound = () => {
  const err = new Error("Lead not found");
  err.statusCode = 404;
  return err;
};

exports.createLead = async (req, res) => {
  const lead = await Lead.create(pickFields(req.body));
  res.status(201).json({ success: true, data: lead });
};

exports.getLeads = async (req, res) => {
  const { status, search } = req.query;
  const filter = {};

  if (status) filter.status = status;
  if (search) {
    const regex = new RegExp(escapeRegex(search), "i");
    filter.$or = [{ name: regex }, { email: regex }];
  }

  const leads = await Lead.find(filter).sort({ createdAt: -1 });
  res.json({ success: true, count: leads.length, data: leads });
};

exports.getLeadById = async (req, res) => {
  const lead = await Lead.findById(req.params.id);
  if (!lead) throw notFound();
  res.json({ success: true, data: lead });
};

exports.updateLead = async (req, res) => {
  const lead = await Lead.findByIdAndUpdate(req.params.id, pickFields(req.body), {
    new: true,
    runValidators: true,
  });
  if (!lead) throw notFound();
  res.json({ success: true, data: lead });
};

exports.deleteLead = async (req, res) => {
  const lead = await Lead.findByIdAndDelete(req.params.id);
  if (!lead) throw notFound();
  res.json({ success: true, message: "Lead deleted" });
};