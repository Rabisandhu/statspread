/* ==========================================================================
   StatSpread.io - Flagship Universal Z-Score Calculator Utility Engine
   Version: 2.0.0 (Gold Standard Production Ready)
   Includes: Live SVG Bell Curve Visualization, Input Validation, 9 Outputs
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // Add Live Input Event Listeners for Real-Time Updating
    const inputs = ['calcRawX', 'calcMeanMu', 'calcStdevSigma'];
    inputs.forEach(id => {
        const el = document.getElementById(id);
        if (el) {
            el.addEventListener('input', runZScoreCalculator);
        }
    });

    // Keyboard Shortcut: Alt+C to Calculate
    document.addEventListener('keydown', (e) => {
        if (e.altKey && e.key.toLowerCase() === 'c') {
            e.preventDefault();
            runZScoreCalculator();
        }
    });

    // Initial Run on Load
    runZScoreCalculator();
});

function runZScoreCalculator() {
    const rawXInput = document.getElementById('calcRawX').value.trim();
    const meanMuInput = document.getElementById('calcMeanMu').value.trim();
    const stdevSigmaInput = document.getElementById('calcStdevSigma').value.trim();
    
    const errorContainer = document.getElementById('calcErrorAlert');
    const resultsContainer = document.getElementById('calcResultsContainer');

    // Parse inputs
    const x = parseFloat(rawXInput);
    const mu = parseFloat(meanMuInput);
    const sigma = parseFloat(stdevSigmaInput);

    // Validation Rules
    if (rawXInput === '' || meanMuInput === '' || stdevSigmaInput === '') {
        showError('Please fill in all three required numeric fields.');
        return;
    }

    if (isNaN(x) || isNaN(mu) || isNaN(sigma)) {
        showError('Inputs must be valid numeric values.');
        return;
    }

    if (sigma <= 0) {
        showError('Standard Deviation (\u03C3) must be strictly greater than zero.');
        return;
    }

    // Hide Errors
    errorContainer.style.display = 'none';

    // 1. Calculate Z-Score: Z = (X - Mu) / Sigma
    const z = (x - mu) / sigma;

    // 2. Calculate Probabilities using Standard Normal Cumulative Distribution Function
    const pLeft = cumulativeNormalCDF(z);
    const pRight = 1 - pLeft;
    const pTwoTailed = 2 * Math.min(pLeft, pRight);

    // 3. Render Outputs
    document.getElementById('outZScore').innerText = z.toFixed(4);
    document.getElementById('outPLeft').innerText = pLeft.toFixed(4);
    document.getElementById('outPRight').innerText = pRight.toFixed(4);
    document.getElementById('outPTwo').innerText = pTwoTailed.toFixed(4);

    // 4. Draw SVG Bell Curve Visualization
    drawBellCurveSVG(z);

    // 5. Generate Plain-English Interpretation
    let interpretation = `A raw score of X = ${x} lies exactly ${Math.abs(z).toFixed(2)} standard deviations `;
    if (z > 0) {
        interpretation += `above the population mean (\u03BC = ${mu}). Approximately ${(pLeft * 100).toFixed(2)}% of population values fall below this score.`;
    } else if (z < 0) {
        interpretation += `below the population mean (\u03BC = ${mu}). Approximately ${(pLeft * 100).toFixed(2)}% of population values fall below this score.`;
    } else {
        interpretation += `exactly at the population mean (\u03BC = ${mu}). Exactly 50.00% of population values fall below this score.`;
    }
    document.getElementById('outInterpretation').innerText = interpretation;

    // 6. Generate Result Explanation & Suggested Next Step
    let explanation = `The standard score (Z-Score) converts your observation into standard deviation units on a Standard Normal Distribution N(0,1). `;
    let nextStep = `Suggested Next Step: Compare this Z-score against critical z-values (\u00B11.96 for \u03B1 = 0.05) to determine statistical significance.`;
    document.getElementById('outExplanation').innerText = explanation;
    document.getElementById('outNextStep').innerText = nextStep;

    // 7. Generate Copyable Formulas Syntax
    const excelFormulaText = `=STANDARDIZE(${x}, ${mu}, ${sigma})`;
    const sheetsFormulaText = `=STANDARDIZE(${x}, ${mu}, ${sigma})`;

    document.getElementById('outExcelFormula').innerText = excelFormulaText;
    document.getElementById('outSheetsFormula').innerText = sheetsFormulaText;

    // Reveal Output Container
    resultsContainer.style.display = 'block';
}

/**
 * Render Live Interactive SVG Normal Distribution Bell Curve
 * Highlights current Z-score marker line
 */
function drawBellCurveSVG(z) {
    const svg = document.getElementById('bellCurveSVG');
    if (!svg) return;

    const width = 500;
    const height = 140;
    const padding = 30;

    // Map Z from [-3.5, +3.5] to SVG X coordinate [padding, width - padding]
    const zMin = -3.5;
    const zMax = 3.5;
    const clampZ = Math.max(zMin, Math.min(zMax, z));
    
    const mapX = (val) => padding + ((val - zMin) / (zMax - zMin)) * (width - 2 * padding);

    // Draw Bell Curve Path
    let pathD = `M ${padding} ${height - 20} `;
    for (let iz = zMin; iz <= zMax; iz += 0.1) {
        const xPos = mapX(iz);
        const pdf = Math.exp(-0.5 * iz * iz) / Math.sqrt(2 * Math.PI);
        const yPos = (height - 20) - (pdf * 250);
        pathD += `L ${xPos.toFixed(1)} ${yPos.toFixed(1)} `;
    }

    const markerX = mapX(clampZ);

    svg.innerHTML = `
        <svg viewBox="0 0 ${width} ${height}" style="width:100%; height:auto;">
            <!-- Axis Line -->
            <line x1="${padding}" y1="${height - 20}" x2="${width - padding}" y2="${height - 20}" stroke="#CBD5E1" stroke-width="2"/>
            
            <!-- Standard Normal Curve -->
            <path d="${pathD}" fill="none" stroke="#3B82F6" stroke-width="3"/>
            
            <!-- Mean Line (Z = 0) -->
            <line x1="${mapX(0)}" y1="10" x2="${mapX(0)}" y2="${height - 20}" stroke="#94A3B8" stroke-dasharray="4" stroke-width="1.5"/>
            <text x="${mapX(0)}" y="${height - 5}" font-size="11" text-anchor="middle" fill="#64748B">&mu; (0)</text>
            
            <!-- Calculated Z Line Marker -->
            <line x1="${markerX}" y1="10" x2="${markerX}" y2="${height - 20}" stroke="#10B981" stroke-width="3"/>
            <circle cx="${markerX}" cy="10" r="5" fill="#10B981"/>
            <text x="${markerX}" y="25" font-size="12" font-weight="bold" text-anchor="middle" fill="#10B981">Z = ${z.toFixed(2)}</text>
        </svg>
    `;
}

/**
 * Display Validation Error Alert
 */
function showError(message) {
    const errorContainer = document.getElementById('calcErrorAlert');
    const resultsContainer = document.getElementById('calcResultsContainer');
    errorContainer.innerText = '\u26A0\uFE0F ' + message;
    errorContainer.style.display = 'block';
    resultsContainer.style.display = 'none';
}

/**
 * High-Precision Standard Normal CDF Approximation (Abramowitz & Stegun)
 */
function cumulativeNormalCDF(z) {
    const t = 1 / (1 + 0.2316419 * Math.abs(z));
    const d = 0.3989423 * Math.exp(-z * z / 2);
    let probability = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
    if (z > 0) probability = 1 - probability;
    return probability;
}
