import React from 'react';
import Image from 'next/image';
import githubIcon from '@/app/assets/icons/github.svg';
import telegramIcon from '@/app/assets/icons/telegram.svg';
import emailIcon from '@/app/assets/icons/email.svg';

export const Footer: React.FC = () => {
  return (
    <footer className="footer-bar">
      <div className="container footer-content">
        <div className="footer-brand">
          <span className="footer-logo">
            DL<span className="logo-dot">.</span>
          </span>
        </div>

        <div className="footer-right">
          <div className="footer-icons">
            <a href="https://github.com/DimaL-svg" aria-label="GitHub" target="_blank" rel="noreferrer">
              <Image src={githubIcon} alt="GitHub" width={24} height={24} />
            </a>
            <a href="https://t.me/DLU_678" aria-label="Telegram" target="_blank" rel="noreferrer">
              <Image src={telegramIcon} alt="Telegram" width={24} height={24} />
            </a>
            <a href="mailto:dimalitvinenko34@gmail.com" aria-label="Email">
              <Image src={emailIcon} alt="Email" width={24} height={24} />
            </a>
          </div>
          <span className="copyright-text">© 2026. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;