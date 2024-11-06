import React from 'react';
import Img from '../../assets/logo.png';

const Logo = ({ tam }) => {
    let pix = '170px';

    if (tam) {
        switch(tam){
            case 'grande':
                pix = '170px';
                break;
            case 'chico':
                pix = '40px';
                break;
            default:
                pix = '170px';
        }
    }

    return (
        <img src={Img} alt='logo' className='logo' width={pix} />
    );
};

export default Logo;