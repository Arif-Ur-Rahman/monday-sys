(function() {
    'use strict';
    
    console.log('🎯 Converting FAQ section to single accordion...');
    
    // 1. FIND THE FAQ CONTAINER (parent of the accordion)
    const accordion = document.querySelector('[x-data="accordion"]');
    if (!accordion) {
        console.error('❌ No accordion found');
        return;
    }
    
    // Find the section that contains the FAQ heading
    let faqSection = accordion.closest('section, div[class*="section"], div[class*="container"]');
    if (!faqSection) {
        faqSection = accordion.parentElement;
    }
    
    // 2. FIND OR CREATE FAQ HEADING
    let faqHeading = null;
    
    // Look for heading before the accordion
    const previousSibling = accordion.previousElementSibling;
    if (previousSibling && 
        (previousSibling.tagName.match(/^H[2-6]$/i) || 
         previousSibling.textContent.trim().toUpperCase() === 'FAQ')) {
        faqHeading = previousSibling;
    } else {
        // Look in the section for FAQ text
        const headings = faqSection.querySelectorAll('h2, h3, h4, h5, h6, p, div');
        for (let heading of headings) {
            if (heading.textContent.trim().toUpperCase() === 'FAQ' && 
                heading !== accordion && 
                !accordion.contains(heading)) {
                faqHeading = heading;
                break;
            }
        }
    }
    
    // Create heading if not found
    if (!faqHeading) {
        faqHeading = document.createElement('h3');
        faqHeading.textContent = 'FAQ';
        faqHeading.className = 'faq-main-heading';
        accordion.parentNode.insertBefore(faqHeading, accordion);
    }
    
    console.log('✅ Found FAQ heading:', faqHeading.textContent);
    
    // 3. INITIALLY COLLAPSE ALL FAQ ITEMS
    console.log('📕 Collapsing all FAQ items initially...');
    
    const allAccordionItems = accordion.querySelectorAll('.accordion-group');
    
    // Close ALL items
    allAccordionItems.forEach(item => {
        const content = item.querySelector('.accordion-content');
        const icon = item.querySelector('span[class*="rotate"]');
        
        if (content) {
            content.style.maxHeight = '0px';
            content.style.opacity = '0';
            content.style.transition = 'max-height 0.3s ease, opacity 0.2s ease';
        }
        
        if (icon) {
            icon.classList.remove('rotate-180');
            icon.classList.add('rotate-0');
        }
    });
    
    // Hide the entire accordion initially
    accordion.style.maxHeight = '0px';
    accordion.style.overflow = 'hidden';
    accordion.style.transition = 'max-height 0.4s ease';
    accordion.setAttribute('data-faq-collapsed', 'true');
    
    console.log(`✅ Collapsed ${allAccordionItems.length} FAQ items`);
    
    // 4. MAKE FAQ HEADING CLICKABLE (TOGGLE ALL)
    console.log('🔧 Making FAQ heading toggle entire section...');
    
    // Style the FAQ heading as clickable
    faqHeading.style.cssText = `
        cursor: pointer !important;
        user-select: none !important;
        display: flex !important;
        align-items: center !important;
        justify-content: space-between !important;
        padding: 16px 0 !important;
        margin-bottom: 0 !important;
        border-bottom: 2px solid #e5e7eb !important;
        transition: all 0.3s ease !important;
        font-size: 24px !important;
        font-weight: 600 !important;
        color: #1e293b !important;
    `;
    
    // Add toggle icon
    const toggleIcon = document.createElement('span');
    toggleIcon.innerHTML = `
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M6 9L12 15L18 9" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
    `;
    toggleIcon.style.cssText = `
        transition: transform 0.3s ease;
        display: flex;
        align-items: center;
        justify-content: center;
    `;
    
    // Add count badge
    const countBadge = document.createElement('span');
    countBadge.textContent = allAccordionItems.length;
    countBadge.style.cssText = `
        background: #f1f5f9;
        color: #64748b;
        font-size: 14px;
        font-weight: 600;
        padding: 2px 10px;
        border-radius: 12px;
        margin-left: 12px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-width: 32px;
    `;
    
    // Create heading content container
    const headingContent = document.createElement('div');
    headingContent.style.cssText = 'display: flex; align-items: center; gap: 12px;';
    headingContent.innerHTML = faqHeading.innerHTML;
    faqHeading.innerHTML = '';
    faqHeading.appendChild(headingContent);
    faqHeading.appendChild(toggleIcon);
    
    // Add count badge to heading content
    headingContent.appendChild(countBadge);
    
    // 5. TOGGLE FUNCTIONALITY
    let isExpanded = false;
    
    function toggleFAQSection() {
        isExpanded = !isExpanded;
        
        if (isExpanded) {
            // EXPAND THE ENTIRE SECTION
            console.log('📖 Expanding entire FAQ section...');
            
            // First expand the container
            accordion.style.maxHeight = accordion.scrollHeight + 'px';
            accordion.removeAttribute('data-faq-collapsed');
            
            // Rotate icon
            toggleIcon.style.transform = 'rotate(180deg)';
            
            // Change heading style
            faqHeading.style.color = '#3b82f6';
            
            // Then expand all individual items with delay
            allAccordionItems.forEach((item, index) => {
                setTimeout(() => {
                    const content = item.querySelector('.accordion-content');
                    const icon = item.querySelector('span[class*="rotate"]');
                    
                    if (content) {
                        content.style.maxHeight = content.scrollHeight + 'px';
                        content.style.opacity = '1';
                    }
                    
                    if (icon) {
                        icon.classList.add('rotate-180');
                        icon.classList.remove('rotate-0');
                    }
                }, index * 30); // Staggered effect
            });
            
            console.log('✅ All FAQs expanded');
            
        } else {
            // COLLAPSE THE ENTIRE SECTION
            console.log('📕 Collapsing entire FAQ section...');
            
            // First collapse all individual items
            allAccordionItems.forEach((item, index) => {
                setTimeout(() => {
                    const content = item.querySelector('.accordion-content');
                    const icon = item.querySelector('span[class*="rotate"]');
                    
                    if (content) {
                        content.style.maxHeight = '0px';
                        content.style.opacity = '0';
                    }
                    
                    if (icon) {
                        icon.classList.remove('rotate-180');
                        icon.classList.add('rotate-0');
                    }
                }, index * 20);
            });
            
            // Then collapse the container
            setTimeout(() => {
                accordion.style.maxHeight = '0px';
                accordion.setAttribute('data-faq-collapsed', 'true');
                
                // Reset icon and heading
                toggleIcon.style.transform = 'rotate(0deg)';
                faqHeading.style.color = '#1e293b';
                
                console.log('✅ All FAQs collapsed');
            }, 300);
        }
    }
    
    // Add click event
    faqHeading.addEventListener('click', toggleFAQSection);
    
    // 6. DISABLE INDIVIDUAL ITEM CLICKS WHEN COLLAPSED
    // (They should only work when section is expanded)
    const individualHeaders = accordion.querySelectorAll('.accordion-header');
    
    individualHeaders.forEach(header => {
        header.addEventListener('click', function(e) {
            if (!isExpanded) {
                e.preventDefault();
                e.stopPropagation();
                
                // First expand the section
                if (!isExpanded) {
                    toggleFAQSection();
                }
                
                // Then after section expands, open this specific item
                setTimeout(() => {
                    // Close all other items
                    allAccordionItems.forEach(otherItem => {
                        if (otherItem !== this.closest('.accordion-group')) {
                            const otherContent = otherItem.querySelector('.accordion-content');
                            const otherIcon = otherItem.querySelector('span[class*="rotate"]');
                            
                            if (otherContent) {
                                otherContent.style.maxHeight = '0px';
                                otherContent.style.opacity = '0.5';
                            }
                            
                            if (otherIcon) {
                                otherIcon.classList.remove('rotate-180');
                                otherIcon.classList.add('rotate-0');
                            }
                        }
                    });
                    
                    // Keep current item open
                    const content = this.closest('.accordion-group').querySelector('.accordion-content');
                    const icon = this.closest('.accordion-group').querySelector('span[class*="rotate"]');
                    
                    if (content) {
                        content.style.maxHeight = content.scrollHeight + 'px';
                        content.style.opacity = '1';
                    }
                    
                    if (icon) {
                        icon.classList.add('rotate-180');
                        icon.classList.remove('rotate-0');
                    }
                }, 400);
                
                return false;
            }
        });
    });
    
    // 7. ADD STYLES
    const styleId = 'faq-single-accordion-styles';
    if (!document.getElementById(styleId)) {
        const style = document.createElement('style');
        style.id = styleId;
        style.textContent = `
            /* FAQ section transition */
            [x-data="accordion"][data-faq-collapsed] {
                opacity: 0.8;
            }
            
            /* Individual items when section collapsed */
            [data-faq-collapsed] .accordion-group {
                pointer-events: none;
                opacity: 0.5;
            }
            
            /* When section expanded */
            [x-data="accordion"]:not([data-faq-collapsed]) .accordion-group {
                pointer-events: all;
                opacity: 1;
                transition: opacity 0.3s ease;
            }
            
            /* Hover effects */
            .faq-main-heading:hover {
                background-color: rgba(59, 130, 246, 0.05) !important;
                padding-left: 12px !important;
                padding-right: 12px !important;
                border-radius: 8px !important;
            }
            
            /* Smooth item animations */
            .accordion-content {
                transition: max-height 0.4s cubic-bezier(0.4, 0, 0.2, 1), 
                            opacity 0.3s ease !important;
            }
            
            /* Staggered animation classes */
            .accordion-group:nth-child(1) { transition-delay: 0.05s; }
            .accordion-group:nth-child(2) { transition-delay: 0.1s; }
            .accordion-group:nth-child(3) { transition-delay: 0.15s; }
            .accordion-group:nth-child(4) { transition-delay: 0.2s; }
            .accordion-group:nth-child(5) { transition-delay: 0.25s; }
            .accordion-group:nth-child(6) { transition-delay: 0.3s; }
            .accordion-group:nth-child(7) { transition-delay: 0.35s; }
            .accordion-group:nth-child(8) { transition-delay: 0.4s; }
            .accordion-group:nth-child(9) { transition-delay: 0.45s; }
            .accordion-group:nth-child(10) { transition-delay: 0.5s; }
            .accordion-group:nth-child(11) { transition-delay: 0.55s; }
        `;
        document.head.appendChild(style);
        console.log('🎨 Added styles');
    }
    
    // 8. CLEANUP FUNCTION
    window.resetFAQToOriginal = function() {
        // Remove our styles
        const style = document.getElementById(styleId);
        if (style) style.remove();
        
        // Remove event listeners
        faqHeading.removeEventListener('click', toggleFAQSection);
        
        // Reset FAQ heading
        faqHeading.style.cssText = '';
        if (toggleIcon.parentNode) toggleIcon.parentNode.removeChild(toggleIcon);
        if (countBadge.parentNode) countBadge.parentNode.removeChild(countBadge);
        
        // Reset accordion container
        accordion.style.cssText = '';
        accordion.removeAttribute('data-faq-collapsed');
        
        // Reset all items to original state (first one open)
        allAccordionItems.forEach((item, index) => {
            const content = item.querySelector('.accordion-content');
            const icon = item.querySelector('span[class*="rotate"]');
            
            if (index === 0) {
                if (content) {
                    content.style.maxHeight = content.scrollHeight + 'px';
                    content.style.opacity = '1';
                }
                if (icon) {
                    icon.classList.add('rotate-180');
                    icon.classList.remove('rotate-0');
                }
            } else {
                if (content) {
                    content.style.maxHeight = '0px';
                    content.style.opacity = '1';
                }
                if (icon) {
                    icon.classList.remove('rotate-180');
                    icon.classList.add('rotate-0');
                }
            }
        });
        
        console.log('✅ FAQ section reset to original state');
    };
    
    // 9. INITIAL MESSAGE
    console.log('='.repeat(50));
    console.log('✅ FAQ SINGLE ACCORDION READY');
    console.log('='.repeat(50));
    console.log(`📊 ${allAccordionItems.length} FAQ items`);
    console.log('');
    console.log('💡 BEHAVIOR:');
    console.log('   1. Initially: FAQ section COMPLETELY COLLAPSED');
    console.log('   2. Click "FAQ" heading → ALL items expand at once');
    console.log('   3. Click again → ALL items collapse');
    console.log('   4. When expanded: Can click individual items');
    console.log('');
    console.log('🔄 Type "resetFAQToOriginal()" to revert');
    
})();