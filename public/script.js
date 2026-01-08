const form = document.getElementById('form');
const resultado = document.getElementById('resultado');
const mesFiltro = document.getElementById('mesFiltro');

const descricaoInput = document.getElementById('descricao');
const dataInput = document.getElementById('data');
const horaInput = document.getElementById('hora');

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const registro = {
    descricao: descricaoInput.value,
    data: dataInput.value,
    hora: horaInput.value
  };

  const response = await fetch('/registrar', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(registro)
  });

  if (!response.ok) {
    alert('Erro ao salvar');
    return;
  }

  form.reset();
  carregar();
});


mesFiltro.addEventListener('change', carregar);

async function carregar() {
  const res = await fetch('/registros');
  const dados = await res.json();

  resultado.innerHTML = '';

  const filtro = mesFiltro.value; // yyyy-mm
  const agrupado = {};

  dados.forEach(r => {
    const mes = r.data.slice(0, 7);
    if (!filtro || filtro === mes) {
      if (!agrupado[mes]) agrupado[mes] = [];
      agrupado[mes].push(r);
    }
  });

  for (const mes in agrupado) {
    const titulo = document.createElement('h3');
    titulo.className = 'font-semibold text-lg';
    titulo.textContent = formatarMes(mes);

    resultado.appendChild(titulo);

    agrupado[mes].forEach(r => {
      const item = document.createElement('p');
      item.className = 'ml-4 text-gray-700';
      item.textContent = `"${r.descricao}" ${formatarData(r.data)} ${r.hora}`;
      resultado.appendChild(item);
    });
  }
}

function formatarMes(mes) {
  const [ano, m] = mes.split('-');
  const meses = ['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'];
  return `${meses[Number(m)-1]}/${ano}`;
}

function formatarData(data) {
  const [ano, mes, dia] = data.split('-');
  return `${dia}/${mes}/${ano}`;
}

carregar();
