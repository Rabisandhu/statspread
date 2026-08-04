/* ==========================================================================
   StatSpread.io - Main JavaScript Engine
   Version: 1.0.0 (Production Ready)
   Performance: Vanilla JS, Zero Third-Party Dependencies
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    initAccordions();
});

/**
 * Initialize Accordion Components for Practice Questions
 */
function initAccordions() {
    const headers = document.querySelectorAll('.accordion-header');
    headers.forEach(header => {
        header.addEventListener('click', () => {
            const content = header.nextElementSibling;
            const isVisible = content.style.display === 'block';
            
            // Close all contents
            document.querySelectorAll('.accordion-content').forEach(c => c.style.display = 'none');
            
            // Toggle current
            if (!isVisible) {
                content.style.display = 'block';
            }
        });
    });
}

/**
 * Copy text to user clipboard
 * @param {string} text - Formula text to copy
 */
function copyToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => {
            alert('Formula copied to clipboard: ' + text);
        }).catch(err => {
            console.error('Clipboard copy error: ', err);
        });
    } else {
        // Fallback for older browsers
        const textarea = document.createElement('textarea');
        textarea.value = text;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        alert('Formula copied to clipboard: ' + text);
    }
}

/**
 * Trigger Window Print for Calculator Result
 */
function printCalculatorResult() {
    window.print();
}

/**
 * Copy current page URL for sharing
 */
function sharePageResult() {
    const currentURL = window.location.href;
    copyToClipboard(currentURL);
    alert('Shareable link copied to clipboard!');
}

/**
 * Trigger PDF Download Hook
 * @param {string} pdfFilename - PDF file name
 */
function downloadPDFResult(pdfFilename) {
    alert('Preparing PDF download: ' + pdfFilename);
    window.open('../assets/pdfs/' + pdfFilename, '_blank');
}
