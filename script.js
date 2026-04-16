function calculateQ() {
    const lambda = parseFloat(document.getElementById('lambda').value);
    const area = parseFloat(document.getElementById('area').value);
    const tExt = parseFloat(document.getElementById('t_ext').value);
    const tInt = parseFloat(document.getElementById('t_int').value);
    const d = parseFloat(document.getElementById('thickness').value);

    if (isNaN(lambda) || isNaN(area) || isNaN(tExt) || isNaN(tInt) || isNaN(d) || d === 0) {
        alert("Барлық мәндерді дұрыс енгізіңіз!");
        return;
    }

    // Қызу айырмасы
    const deltaT = Math.abs(tExt - tInt);

    // Q есептеу
    const q = (lambda * area * deltaT) / d;

    // Шығару
    const resultBox = document.getElementById('result-container');
    const qValue = document.getElementById('q-value');

    // Санды форматтау (егер өте үлкен болса)
    qValue.innerText = q.toLocaleString('kk-KZ', { maximumFractionDigits: 2 });
    
    resultBox.classList.remove('hidden');
}
