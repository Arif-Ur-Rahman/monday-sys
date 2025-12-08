// ====== SIMPLE COLLAPSIBLE SECTIONS ======
// Minimal code for both sections
// =========================================

(function() {
    'use strict';
    
    console.log('🔧 Making sections collapsible...');
    
    // 1. "What's in the box" section
    const boxSection = document.querySelector('div.lg\\:mt-\\[40px\\]');
    if (boxSection) {
        const boxHeading = boxSection.querySelector('h5');
        if (boxHeading) {
            // Make heading clickable
            boxHeading.style.cursor = 'pointer';
            boxHeading.style.userSelect = 'none';
            boxHeading.style.display = 'flex';
            boxHeading.style.alignItems = 'center';
            boxHeading.style.justifyContent = 'space-between';
            boxHeading.style.padding = '16px 0';
            boxHeading.style.borderBottom = '2px solid #e5e7eb';
            
            // Add icon - INITIALLY DOWN ARROW (section is open)
            const boxIcon = document.createElement('span');
            boxIcon.textContent = '▼'; // Down arrow when open (pointing to content)
            boxHeading.appendChild(boxIcon);
            
            // Find content to collapse (everything after heading container)
            const contentContainer = boxSection.querySelector('.swiper');
            if (contentContainer) {
                contentContainer.style.transition = 'max-height 0.4s ease, opacity 0.3s ease';
                
                // ADD SIMPLE BORDER TO THE BOX SECTION
                boxSection.style.border = '1px solid #e5e7eb'; // Light gray border
                boxSection.style.borderRadius = '8px'; // Rounded corners
                boxSection.style.padding = '0 16px'; // Add padding inside border
                boxSection.style.marginTop = '16px'; // Add some spacing
                
                let isBoxOpen = true;
                
                boxHeading.addEventListener('click', function() {
                    isBoxOpen = !isBoxOpen;
                    
                    if (isBoxOpen) {
                        // Expand
                        contentContainer.style.maxHeight = contentContainer.scrollHeight + 'px';
                        contentContainer.style.opacity = '1';
                        boxIcon.textContent = '▼'; // Down arrow when open
                        console.log('📦 "What\'s in the box" expanded');
                    } else {
                        // Collapse
                        contentContainer.style.maxHeight = '0px';
                        contentContainer.style.opacity = '0.5';
                        boxIcon.textContent = '▲'; // Up arrow when closed
                        console.log('📦 "What\'s in the box" collapsed');
                    }
                });
                
                console.log('✅ "What\'s in the box" made collapsible (with border)');
            }
        }
    }
    
    // 2. FAQ section
    const faqAccordion = document.querySelector('[x-data="accordion"]');
    if (faqAccordion) {
        // Find FAQ heading
        let faqHeading = faqAccordion.previousElementSibling;
        while (faqHeading && !faqHeading.textContent.trim().toUpperCase().includes('FAQ')) {
            faqHeading = faqHeading.previousElementSibling;
        }
        
        if (!faqHeading) {
            faqHeading = document.createElement('h3');
            faqHeading.textContent = 'FAQ';
            faqAccordion.parentNode.insertBefore(faqHeading, faqAccordion);
        }
        
        // Style FAQ heading
        faqHeading.style.cssText = `
            cursor: pointer;
            user-select: none;
            padding: 16px 0;
            margin-bottom: 0;
            border-bottom: 2px solid #e5e7eb;
            display: flex;
            align-items: center;
            justify-content: space-between;
            font-size: 20px;
            font-weight: 600;
        `;
        
        // Add icon - INITIALLY DOWN ARROW (section is closed)
        const faqIcon = document.createElement('span');
        faqIcon.textContent = '▼'; // Down arrow when closed (pointing to show content below)
        faqHeading.appendChild(faqIcon);
        
        // Initially collapse FAQ
        faqAccordion.style.maxHeight = '0px';
        faqAccordion.style.overflow = 'hidden';
        faqAccordion.style.transition = 'max-height 0.4s ease';
        
        const allFAQItems = faqAccordion.querySelectorAll('.accordion-group');
        allFAQItems.forEach(item => {
            const content = item.querySelector('.accordion-content');
            if (content) content.style.maxHeight = '0px';
        });
        
        // FAQ toggle
        let isFAQOpen = false;
        
        faqHeading.addEventListener('click', function() {
            isFAQOpen = !isFAQOpen;
            
            if (isFAQOpen) {
                // Expand
                faqAccordion.style.maxHeight = faqAccordion.scrollHeight + 'px';
                faqIcon.textContent = '▲'; // Up arrow when open
                
                // Expand all items
                allFAQItems.forEach(item => {
                    const content = item.querySelector('.accordion-content');
                    if (content) content.style.maxHeight = content.scrollHeight + 'px';
                });
                
                console.log('📖 FAQ expanded (all items)');
            } else {
                // Collapse
                faqAccordion.style.maxHeight = '0px';
                faqIcon.textContent = '▼'; // Down arrow when closed
                
                // Collapse all items
                allFAQItems.forEach(item => {
                    const content = item.querySelector('.accordion-content');
                    if (content) content.style.maxHeight = '0px';
                });
                
                console.log('📕 FAQ collapsed');
            }
        });
        
        console.log(`✅ FAQ section made collapsible (${allFAQItems.length} items)`);
    }
    
    console.log('='.repeat(40));
    console.log('✅ BOTH SECTIONS READY');
    console.log('='.repeat(40));
    console.log('📦 "What\'s in the box": Click heading to toggle (with border)');
    console.log('📖 FAQ: Click heading to expand/collapse all items');
    
})();