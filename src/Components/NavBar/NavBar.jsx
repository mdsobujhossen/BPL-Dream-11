import React from 'react';
import dollarImg from '../../assets/dollar.png'

const NavBar = ({coins}) => {
    return (
        <div className="navbar bg-base-100 shadow-sm container mx-auto">
            <div className="flex-1">
                <a className="btn btn-ghost text-xl">daisyUI</a>
            </div>
            <div className="flex-none">
                <button className="btn font-bold text-xl">
                    {coins} Coin
                    <img src={dollarImg} alt="" />
                </button>
            </div>
        </div>
    );
};

export default NavBar;