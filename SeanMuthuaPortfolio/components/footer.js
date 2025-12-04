class CustomFooter extends HTMLElement {
    connectedCallback() {
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.innerHTML = `
            <style>
                :host {
                    display: block;
                    background: rgba(17, 24, 39, 0.8);
                    backdrop-filter: blur(10px);
                    border-top: 1px solid rgba(255, 255, 255, 0.1);
                }
                
                footer {
                    max-width: 1200px;
                    margin: 0 auto;
                    padding: 3rem 2rem;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    text-align: center;
                }
                
                .social-links {
                    display: flex;
                    gap: 1.5rem;
                    margin-bottom: 2rem;
                }
                
                .social-links a {
                    color: rgba(255, 255, 255, 0.7);
                    transition: all 0.3s ease;
                }
                
                .social-links a:hover {
                    color: white;
                    transform: translateY(-3px);
                }
                
                .copyright {
                    color: rgba(255, 255, 255, 0.5);
                    font-size: 0.875rem;
                }
            </style>
            <footer>
                <div class="social-links">
                    <a href="#" aria-label="GitHub">
                        <i data-feather="github"></i>
                    </a>
                    <a href="#" aria-label="LinkedIn">
                        <i data-feather="linkedin"></i>
                    </a>
                    <a href="#" aria-label="Twitter">
                        <i data-feather="twitter"></i>
                    </a>
                    <a href="#" aria-label="Email">
                        <i data-feather="mail"></i>
                    </a>
                </div>
                <p class="copyright">
                    © ${new Date().getFullYear()} Sean Muthua. All rights reserved.
                </p>
            </footer>
        `;
        
        // Initialize feather icons
        feather.replace();
    }
}

customElements.define('custom-footer', CustomFooter);