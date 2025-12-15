
document.addEventListener('DOMContentLoaded', () => {
    // Smooth scrolling for navigation links
    document.querySelectorAll('a.nav-link[href^="#"], .hero .btn').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });

            // Optional: Close mobile nav if applicable
            // const navMenu = document.querySelector('.nav-menu');
            // if (navMenu && navMenu.classList.contains('active')) {
            //     navMenu.classList.remove('active');
            // }
        });
    });

    // Dark Mode Toggle
    const darkModeToggle = document.getElementById('dark-mode-toggle');
    const body = document.body;
    const isDarkMode = localStorage.getItem('darkMode') === 'true';

    // Apply dark mode preference on load
    if (isDarkMode) {
        body.classList.add('dark-mode');
        darkModeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    } else {
        darkModeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    }

    darkModeToggle.addEventListener('click', () => {
        body.classList.toggle('dark-mode');
        const currentMode = body.classList.contains('dark-mode');
        localStorage.setItem('darkMode', currentMode);
        darkModeToggle.innerHTML = currentMode ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
    });

    // Sticky Header (Optional, CSS position: sticky handles most)
    // You might add a class for styling changes if needed
    // const header = document.querySelector('.header');
    // window.addEventListener('scroll', () => {
    //     if (window.scrollY > 50) {
    //         header.classList.add('scrolled');
    //     } else {
    //         header.classList.remove('scrolled');
    //     }
    // });

    // Project Modals
    const projectModal = document.getElementById('project-modal');
    const closeModalButton = projectModal.querySelector('.close-button');
    const modalProjectTitle = document.getElementById('modal-project-title');
    const modalProjectTech = projectModal.querySelector('.modal-project-tech');
    const modalProjectDetails = document.getElementById('modal-project-details');
    const modalActions = projectModal.querySelector('.modal-actions');

    const projectsData = {
        "fertilizer-analysis": {
            title: "Fertilizer Market Analysis in India",
            tech: "Python (EDA & Web Scraping)",
            details: `
                <p><strong>Description:</strong> This project involved a comprehensive analysis of the fertilizer market in India, leveraging web scraping and exploratory data analysis (EDA).</p>
                <ul>
                    <li>Scraped fertilizer product data from Flipkart using Python, BeautifulSoup, and Requests; gathered pricing, ratings, and detailed specifications for over 1500 products each week, improving data acquisition efficiency.</li>
                    <li>Enhanced disparate data formats within a database of 1500+ fertilizer products weekly using Python, enabling seamless integration and improving data processing speeds by 20%.</li>
                    <li>Deployed Exploratory Data Analysis (EDA) to compare organic vs. inorganic fertilizers and identify pricing, rating, and demand trends.</li>
                    <li>Implemented five customer segmentation analyses utilizing Seaborn and Matplotlib, revealing vital customer preferences and trends that contributed to a 15% increase in targeted marketing efficiency.</li>
                    <li>Sculpted a comprehensive analysis of fertilizer trends across 1000 rows and 9 columns, influencing a top 3 management decision regarding optimal product positioning strategy.</li>
                </ul>
            `,
            links: [
                // { type: "GitHub", url: "#" } // Add actual GitHub link if available
            ]
        },
        "grocery-management": {
            title: "Grocery Store Management System",
            tech: "SQL Data Analysis Project",
            details: `
                <p><strong>Description:</strong> A SQL-based data analysis project focused on optimizing operations for a grocery store through robust database design and insightful data analysis.</p>
                <ul>
                    <li>Engineered schema featuring primary and foreign keys to establish integrity constraints; led to a 7% improvement in data accuracy and database uptime of 99.9% for business operations.</li>
                    <li>Constructed schema with primary keys, foreign keys, and integrity constraints to ensure consistent and efficient data storage.</li>
                    <li>Performed in-depth data analysis utilizing SQL to identify and resolve 12 data quality issues within the product database, which reduced reporting errors by 10%.</li>
                    <li>Executed analysis to identify top customers, best-selling products, and sales trends, supporting data-driven decisions.</li>
                    <li>Evaluated sales data and identified slow-moving inventory items, implementing a clearance strategy that freed up warehouse space and recouped 15% of the initial investment.</li>
                </ul>
            `,
            links: []
        },
        "banking-dashboard": {
            title: "Banking Data Analysis Dashboard",
            tech: "Power BI",
            details: `
                <p><strong>Description:</strong> This project involved creating a dynamic Power BI dashboard to visualize and analyze key banking transaction data, customer behavior, and financial performance metrics.</p>
                <ul>
                    <li>Generated an interactive Power BI dashboard to analyze banking transactions, customer behavior, and financial performance.</li>
                    <li>Refined and restructured raw sales data with Power Query, fixing inconsistencies and errors, leading to a 20% improvement in the accuracy of inventory forecasts.</li>
                    <li>Architected intricate DAX measures for comprehensive trend analysis, total balance calculations, and detailed customer segmentation, enabling a 25% reduction in report generation time for stakeholders.</li>
                    <li>Created visual reports using charts, KPIs, slicers, drill-through, and tooltips for enhanced user insights.</li>
                    <li>Optimized decision-making by automating reporting and enabling real-time monitoring of financial indicators.</li>
                </ul>
            `,
            links: [
                // { type: "Live Demo (Power BI)", url: "#" } // Add actual Power BI link if available
            ]
        }
    };

    document.querySelectorAll('.view-project-btn').forEach(button => {
        button.addEventListener('click', (e) => {
            const projectId = e.target.closest('.project-card').dataset.projectId;
            const project = projectsData[projectId];

            if (project) {
                modalProjectTitle.textContent = project.title;
                modalProjectTech.textContent = project.tech;
                modalProjectDetails.innerHTML = project.details;
                modalActions.innerHTML = ''; // Clear previous links

                project.links.forEach(link => {
                    const linkBtn = document.createElement('a');
                    linkBtn.href = link.url;
                    linkBtn.target = '_blank';
                    linkBtn.rel = 'noopener noreferrer';
                    linkBtn.classList.add('btn', 'secondary-btn');
                    linkBtn.innerHTML = `<i class="fab fa-${link.type.toLowerCase() === 'github' ? 'github' : 'external-link-alt'}"></i> ${link.type}`;
                    modalActions.appendChild(linkBtn);
                });
                projectModal.style.display = 'flex'; // Show modal
                body.style.overflow = 'hidden'; // Prevent scrolling background
            }
        });
    });

    closeModalButton.addEventListener('click', () => {
        projectModal.style.display = 'none'; // Hide modal
        body.style.overflow = ''; // Restore scrolling
    });

    // Close modal if clicked outside of modal content
    window.addEventListener('click', (e) => {
        if (e.target === projectModal) {
            projectModal.style.display = 'none';
            body.style.overflow = '';
        }
    });

    // Highlight active nav link on scroll
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${entry.target.id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, {
        rootMargin: '-30% 0px -30% 0px' // Adjust to make the active state change smoothly
    });

    sections.forEach(section => {
        observer.observe(section);
    });

    // Set 'Home' or 'About' as active initially
    if (navLinks.length > 0) {
        // Find the "About" link and set it as active if the page starts there,
        // otherwise default to the first link or consider the hero section.
        // For simplicity, let's make the "About" link active if scrolled to it, otherwise, no initial active state until scroll.
        // This is handled by the IntersectionObserver.
    }
});
