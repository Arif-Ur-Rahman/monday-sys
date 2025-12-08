(function () {
    'use strict';

    console.log('✨ Enhancing MyoSauna product page...');

    console.log('📦 Making "What\'s in the box" collapsible...');

    const boxSection = document.querySelector('div.lg\\:mt-\\[40px\\]');
    if (boxSection) {
        const boxHeading = boxSection.querySelector('h5');
        if (boxHeading) {
            boxHeading.style.cursor = 'pointer';
            boxHeading.style.userSelect = 'none';
            boxHeading.style.display = 'flex';
            boxHeading.style.alignItems = 'center';
            boxHeading.style.justifyContent = 'space-between';
            boxHeading.style.padding = '16px 0';
            boxHeading.style.borderBottom = '2px solid #e5e7eb';

            const boxIcon = document.createElement('span');
            boxIcon.style.cssText = `
                position: relative;
                width: 20px;
                height: 20px;
                display: flex;
                align-items: center;
                justify-content: center;
                transition: transform 0.3s ease;
            `;
            
            // Create simple dropdown arrow using CSS borders
            boxIcon.innerHTML = `
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M4 6 L8 10 L12 6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
                </svg>
            `;
            
            boxHeading.appendChild(boxIcon);

            const contentContainer = boxSection.querySelector('.swiper');
            if (contentContainer) {
                contentContainer.style.transition = 'max-height 0.4s ease, opacity 0.3s ease';

                boxSection.style.border = '1px solid #e5e7eb';
                boxSection.style.borderRadius = '8px';
                boxSection.style.padding = '0 16px';
                boxSection.style.marginTop = '16px';

                let isBoxOpen = true;

                boxHeading.addEventListener('click', function () {
                    isBoxOpen = !isBoxOpen;
                    if (isBoxOpen) {
                        contentContainer.style.maxHeight = contentContainer.scrollHeight + 'px';
                        contentContainer.style.opacity = '1';
                        boxIcon.style.transform = 'rotate(0deg)';
                    } else {
                        contentContainer.style.maxHeight = '0px';
                        contentContainer.style.opacity = '0.5';
                        boxIcon.style.transform = 'rotate(-180deg)';
                    }
                });

                console.log('✅ "What\'s in the box" made collapsible');
            }
        }
    }

    console.log('📖 Making FAQ section collapsible...');

    const faqAccordion = document.querySelector('[x-data="accordion"]');
    if (faqAccordion) {
        let faqHeading = faqAccordion.previousElementSibling;

        while (faqHeading && !faqHeading.textContent.trim().toUpperCase().includes('FAQ')) {
            faqHeading = faqHeading.previousElementSibling;
        }

        if (!faqHeading) {
            faqHeading = document.createElement('h3');
            faqHeading.textContent = 'FAQ';
            faqAccordion.parentNode.insertBefore(faqHeading, faqAccordion);
        }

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

        const faqIcon = document.createElement('span');
        faqIcon.style.cssText = `
            position: relative;
            width: 20px;
            height: 20px;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: transform 0.3s ease;
        `;
        
        // Create simple dropdown arrow using SVG
        faqIcon.innerHTML = `
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M4 6 L8 10 L12 6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
            </svg>
        `;
        
        faqHeading.appendChild(faqIcon);

        // Hide the entire FAQ accordion container when collapsed
        faqAccordion.style.cssText = `
            max-height: 0px;
            overflow: hidden;
            transition: max-height 0.4s ease;
            opacity: 0;
        `;

        const allFAQItems = faqAccordion.querySelectorAll('.accordion-group');
        let isFAQOpen = false;

        // Initially collapse everything
        allFAQItems.forEach(item => {
            const content = item.querySelector('.accordion-content');
            const trigger = item.querySelector('.accordion-trigger');
            
            if (content) {
                content.style.maxHeight = '0px';
                content.style.overflow = 'hidden';
                content.style.transition = 'max-height 0.3s ease';
            }
            
            // Add individual FAQ item toggle functionality if triggers exist
            if (trigger) {
                trigger.style.cursor = 'pointer';
                trigger.style.userSelect = 'none';
                trigger.style.display = 'flex';
                trigger.style.alignItems = 'center';
                trigger.style.justifyContent = 'space-between';
                trigger.style.padding = '12px 0';
                
                // Add individual arrow for each FAQ item
                const itemIcon = document.createElement('span');
                itemIcon.style.cssText = `
                    position: relative;
                    width: 16px;
                    height: 16px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    transition: transform 0.3s ease;
                    margin-left: 8px;
                `;
                itemIcon.innerHTML = `
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M3 4.5 L6 7.5 L9 4.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
                    </svg>
                `;
                trigger.appendChild(itemIcon);
                
                trigger.addEventListener('click', function(e) {
                    e.stopPropagation(); // Prevent triggering the main FAQ toggle
                    const content = this.parentNode.querySelector('.accordion-content');
                    if (content) {
                        const isOpen = content.style.maxHeight !== '0px';
                        if (isOpen) {
                            content.style.maxHeight = '0px';
                            itemIcon.style.transform = 'rotate(0deg)';
                        } else {
                            content.style.maxHeight = content.scrollHeight + 'px';
                            itemIcon.style.transform = 'rotate(-180deg)';
                        }
                    }
                });
            }
        });

        faqHeading.addEventListener('click', function () {
            isFAQOpen = !isFAQOpen;

            if (isFAQOpen) {
                // Open main FAQ section
                faqAccordion.style.maxHeight = faqAccordion.scrollHeight + 'px';
                faqAccordion.style.opacity = '1';
                faqIcon.style.transform = 'rotate(-180deg)';
                
                // Keep individual FAQ items collapsed initially
                // Users can click to expand individual items
                
            } else {
                // Close main FAQ section
                faqAccordion.style.maxHeight = '0px';
                faqAccordion.style.opacity = '0';
                faqIcon.style.transform = 'rotate(0deg)';
                
                // Also collapse all individual FAQ items
                allFAQItems.forEach(item => {
                    const content = item.querySelector('.accordion-content');
                    const itemIcon = item.querySelector('.accordion-trigger span');
                    if (content) {
                        content.style.maxHeight = '0px';
                    }
                    if (itemIcon) {
                        itemIcon.style.transform = 'rotate(0deg)';
                    }
                });
            }
        });

        console.log(`✅ FAQ section made collapsible (${allFAQItems.length} items)`);
    }

    console.log('🚚 Adding delivery information box...');

    const priceContainer = document.querySelector('.flex.flex-wrap.items-center.justify-between');
    if (priceContainer) {
        const deliveryBox = document.createElement('div');
        deliveryBox.className = 'delivery-info-box';
        deliveryBox.style.cssText = `
            width: 100%;
            margin-top: 20px;
            padding: 16px;
            background: #f8fafc;
            border: 1px solid #e5e7eb;
            border-radius: 8px;
            display: flex;
            flex-direction: column;
            gap: 12px;
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        `;

        const deliveryTime = document.createElement('div');
        deliveryTime.style.cssText = `
            display: flex;
            align-items: center;
            gap: 12px;
            color: #1e293b;
            font-weight: 500;
            font-size: 16px;
        `;

        const timeIcon = document.createElement('span');
        timeIcon.innerHTML = '⏱️';
        timeIcon.style.fontSize = '18px';

        const timeText = document.createElement('span');
        timeText.textContent = 'Est Delivery 4 weeks';

        deliveryTime.appendChild(timeIcon);
        deliveryTime.appendChild(timeText);

        const freeDelivery = document.createElement('div');
        freeDelivery.style.cssText = `
            display: flex;
            align-items: center;
            gap: 12px;
            color: #065f46;
            font-weight: 500;
            font-size: 16px;
        `;

        const deliveryIcon = document.createElement('span');
        deliveryIcon.innerHTML = '🚚';
        deliveryIcon.style.fontSize = '18px';

        const deliveryText = document.createElement('span');
        deliveryText.textContent = 'Free delivery on orders over £200';

        freeDelivery.appendChild(deliveryIcon);
        freeDelivery.appendChild(deliveryText);

        const separator = document.createElement('div');
        separator.style.cssText = `
            height: 1px;
            background: linear-gradient(90deg, transparent, #e5e7eb, transparent);
            margin: 4px 0;
        `;

        const extraInfo = document.createElement('div');
        extraInfo.style.cssText = `
            display: flex;
            flex-wrap: wrap;
            gap: 8px;
            margin-top: 8px;
        `;

        const badges = [
            { text: '✓ Free UK Delivery', color: '#065f46', bg: '#d1fae5' },
            { text: '✓ 1 Year Warranty', color: '#1e40af', bg: '#dbeafe' },
            { text: '✓ 60 Day Money Back', color: '#7c3aed', bg: '#ede9fe' }
        ];

        badges.forEach(badge => {
            const badgeEl = document.createElement('span');
            badgeEl.textContent = badge.text;
            badgeEl.style.cssText = `
                padding: 4px 10px;
                border-radius: 16px;
                font-size: 13px;
                font-weight: 500;
                background-color: ${badge.bg};
                color: ${badge.color};
            `;
            extraInfo.appendChild(badgeEl);
        });

        deliveryBox.appendChild(deliveryTime);
        deliveryBox.appendChild(freeDelivery);
        deliveryBox.appendChild(separator);
        deliveryBox.appendChild(extraInfo);

        priceContainer.parentNode.insertBefore(deliveryBox, priceContainer.nextSibling);

        deliveryBox.style.opacity = '0';
        deliveryBox.style.transform = 'translateY(10px)';
        deliveryBox.style.transition = 'opacity 0.5s ease, transform 0.5s ease';

        setTimeout(() => {
            deliveryBox.style.opacity = '1';
            deliveryBox.style.transform = 'translateY(0)';
        }, 300);

        console.log('✅ Delivery information box added');
    }

    console.log('='.repeat(50));
    console.log('🎉 ALL ENHANCEMENTS COMPLETE!');
    console.log('='.repeat(50));
})();