import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { supportedLanguages } from '../utils/i18n';
import './authblock.css';
import flogo from '../assets/images/logomini.png';

const AuthBlock =() => {
    const { t } = useTranslation();
return <div className='mainblock-blue'>
            <div className='mainblock-white'>
                <div className='forma-welcome'>
                    <p>Welcome to Forma website</p>
                    <img src={flogo} alt="Forma Logo"/>
                </div>
            </div>
         </div>;
};

export default AuthBlock;