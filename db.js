const mongoose = require('mongoose');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/prova';

mongoose
  .connect(MONGODB_URI)
  .then(() => console.log('Conectado ao MongoDB'))
  .catch((err) => console.error('Erro ao conectar ao MongoDB:', err.message));

const cidadeSchema = new mongoose.Schema(
  {
    cidade: String,
    temp: String,
  },
  { collection: 'prova' }
);

const Cidade = mongoose.model('Cidade', cidadeSchema);

module.exports = { mongoose, Cidade };
