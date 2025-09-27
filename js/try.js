// js/script.js

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('aguinaldoForm');
    const resultadoDiv = document.getElementById('resultado');
    
    // Elementos para mostrar los resultados
    const resNombre = document.getElementById('resNombre');
    const resSueldoBase = document.getElementById('resSueldoBase');
    const resAguinaldo = document.getElementById('resAguinaldo');
    const resTotalPagar = document.getElementById('resTotalPagar');

    form.addEventListener('submit', (e) => {
        e.preventDefault(); // Previene el envío por defecto del formulario

        // 1. Obtener valores de los campos
        const nombreEmpleado = document.getElementById('nombreEmpleado').value;
        const sueldoMensual = parseFloat(document.getElementById('sueldoMensual').value);
        const mesesTrabajados = parseInt(document.getElementById('mesesTrabajados').value);

        // 2. Realizar los cálculos del aguinaldo
        let aguinaldoExtra = 0;
        
        // Regla 1: 2000 extras por cada año completo, hasta un máximo de 10,000
        const anosCompletos = Math.floor(mesesTrabajados / 12);
        let extraPorAnos = anosCompletos * 2000;
        
        // Aplicar límite máximo de 10,000 para la parte de años completos
        const MAX_EXTRA_ANOS = 10000;
        aguinaldoExtra += Math.min(extraPorAnos, MAX_EXTRA_ANOS);

        // Regla 2: 100 por mes sobrante
        const mesesSobrantes = mesesTrabajados % 12;
        const extraPorMesesSobrantes = mesesSobrantes * 100;
        aguinaldoExtra += extraPorMesesSobrantes;

        // 3. Calcular el total a pagar
        const totalPagar = sueldoMensual + aguinaldoExtra;
        
        // 4. Mostrar los resultados
        // Usar toLocaleString para formato de moneda (ej: 5,000.00)
        const sueldoFormato = sueldoMensual.toLocaleString('es-MX', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        const aguinaldoFormato = aguinaldoExtra.toLocaleString('es-MX', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        const totalFormato = totalPagar.toLocaleString('es-MX', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        
        resNombre.textContent = nombreEmpleado;
        resSueldoBase.textContent = sueldoFormato;
        resAguinaldo.textContent = aguinaldoFormato;
        resTotalPagar.textContent = totalFormato;

        resultadoDiv.style.display = 'block'; // Mostrar la sección de resultados
    });
});

