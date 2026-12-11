module.exports = {
  attributes: {
    title: { type: 'string', required: true },
    date: { type: 'string', required: true },
    summary: { type: 'string', defaultsTo: '' },
    content: { type: 'string', required: true },
  },
};