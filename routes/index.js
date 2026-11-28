const express = require('express');
const router = express.Router();
const { Cidade } = require('../db');

/* GET home page. */
router.get('/', (req, res) => {
  res.render('index', { title: 'Express' });
});

/* GET lista de cidades. */
router.get('/cidadelist', async (req, res, next) => {
  try {
    const cidadelist = await Cidade.find({}).lean();
    res.render('cidadelist', { cidadelist });
  } catch (err) {
    next(err);
  }
});

router.get('/cidadeerro', (req, res) => {
  res.render('cidadeerro', { title: 'Erro Cep procura' });
});

router.get('/procuracidade', (req, res) => {
  res.render('procuracidade', { title: 'Cep procura' });
});

/* POST procura cidade a partir de um CEP (ViaCEP). */
router.post('/searchcidade', async (req, res) => {
  try {
    const cep = req.body.cep;
    const resp = await fetch(
      `https://viacep.com.br/ws/${encodeURIComponent(cep)}/json/`
    );
    const data = await resp.json();

    if (data.erro) {
      return res.redirect('cidadeerro');
    }

    const docs = await Cidade.find({ cidade: data.localidade }).lean();
    if (docs.length === 0) {
      return res.redirect('cidadeerro');
    }
    res.render('cidadeespecifica', { cidadeespecifica: docs });
  } catch (err) {
    console.error(err);
    res.redirect('cidadeerro');
  }
});

/* GET formulário de nova cidade. */
router.get('/newcidade', (req, res) => {
  res.render('newcidade', { title: 'Nova cidade' });
});

/* POST adiciona uma cidade. */
router.post('/addcidade', async (req, res, next) => {
  try {
    await Cidade.create({ cidade: req.body.cidade, temp: req.body.temp });
    res.redirect('cidadelist');
  } catch (err) {
    next(err);
  }
});

module.exports = router;
