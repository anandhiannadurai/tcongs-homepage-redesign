// js/component-loader.js
async function loadComponents() {
    const elements = document.querySelectorAll('[data-include]');
    const fetchPromises = Array.from(elements).map(async (el) => {
        const file = el.getAttribute('data-include');
        try {
            const response = await fetch(file);
            if (response.ok) {
                const html = await response.text();
                // Replace the placeholder with the actual content
                el.outerHTML = html;
            } else {
                console.error(`Error loading component ${file}: ${response.statusText}`);
            }
        } catch (error) {
            console.error(`Error fetching component ${file}:`, error);
        }
    });

    await Promise.all(fetchPromises);
    
    // Dispatch an event so main.js knows it's safe to run DOM-dependent scripts
    document.dispatchEvent(new Event('ComponentsLoaded'));
}

// Start loading components as soon as this script runs
loadComponents();
