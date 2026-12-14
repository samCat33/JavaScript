import {formatCurrency} from '../../scripts/utils/money.js'

describe('test suite: formatCurrency', () => {

    //1
    it('converts cents into dollars', () => {
        expect(formatCurrency(2095)).toEqual('20.95');
    });

    //2
    it('converts 0 to 0.00', () => {
        expect(formatCurrency(0)).toEqual('0.00');
    });

    //3
    it('converts number with lots of decimals into number with two decimals after division', () => {
        expect(formatCurrency(100.00000)).toEqual('1.00');
    });
    
    //4
    it('Converts two digit number into cents', () => {
        expect(formatCurrency(50)).toEqual('0.50');
    });
       
    //5
    it('Converts one-digit number into cents', () => {
        expect(formatCurrency(1)).toEqual('0.01');
    });
       
    //6
    it('Converts one-digit number into cents with rounding up', () => {
        expect(formatCurrency(0.5)).toEqual('0.01');
    });

    //7
    it('Rounds the cent of a value with dollars down when necessary', () => {
        expect(formatCurrency(800.05)).toEqual('8.00');
    });

    //8
    it('Rounds the cent of a value with dollars up when necessary', () => {
        expect(formatCurrency(800.5)).toEqual('8.01');
    });

    //9
    it('rounding down works with big dollar values', () => {
        expect(formatCurrency(9000.4)).toEqual('90.00');
    });

    //10
    it('rounding up works with big dollar values', () => {
        expect(formatCurrency(9000.5)).toEqual('90.01');
    });

});





