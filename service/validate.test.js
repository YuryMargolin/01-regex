const {validateEcmascriptText, validateDomainZone, validateNumber255,
    validateCreditCardNumber, validateDateEuro, validateDateISO8601, validatePhoneNumber} = require('./validate');
const {describe, test, expect} = require('@jest/globals');


describe('validateEcmascriptText', () => {
    test('should return true if ECMAScript is provided', () => {
        expect(validateEcmascriptText('  ecmascript')).toBe(true);
        expect(validateEcmascriptText('ecmascript')).toBe(true);
        expect(validateEcmascriptText('  ecmascript6')).toBe(true);
        expect(validateEcmascriptText('  ecmascript16')).toBe(true);
        expect(validateEcmascriptText('  ECMAScript')).toBe(true);
    });

    test('should return false if ECMAScript is provided', () => {
        expect(validateEcmascriptText('  ecmascrip')).toBe(false);
        expect(validateEcmascriptText('ecmascript0')).toBe(false);
        expect(validateEcmascriptText('  ecmascript19')).toBe(false);
        expect(validateEcmascriptText('10  ecmascript16')).toBe(false);
        expect(validateEcmascriptText('  ECMAS  cript')).toBe(false);
    });
})

describe('validateDomainZone', () => {
    test('domain is valid', () => {
        expect(validateDomainZone('abrakadabra.il')).toBe(true);
        expect(validateDomainZone('abrakadabra.com')).toBe(true);
        expect(validateDomainZone('abrakadabra.org')).toBe(true);
        expect(validateDomainZone('abra-kadabra.il')).toBe(true);
        expect(validateDomainZone('abra.kadabra2025.il')).toBe(true);
        expect(validateDomainZone('abra_kadabra2025.il')).toBe(true);
    });

    test('domain is not valid', () => {
        expect(validateDomainZone('abrakadabra.ru')).toBe(false);
        expect(validateDomainZone('.com')).toBe(false);
        expect(validateDomainZone('abrakadabraorg')).toBe(false);
        expect(validateDomainZone('abra$kadabra.il')).toBe(false);
    });
})


describe('validateCreditCardNumber', () => {
    test('credit card number is valid', () => {
        expect(validateCreditCardNumber('1234567890123456')).toBe(true);
        expect(validateCreditCardNumber('0000000000000000')).toBe(true);
        expect(validateCreditCardNumber('22222222')).toBe(true);
        expect(validateCreditCardNumber('333333333333')).toBe(true);
    });

    test('credit card number is not valid', () => {
        expect(validateCreditCardNumber('g23s34s')).toBe(false);
        expect(validateCreditCardNumber('1111 1111 1111 1111')).toBe(false);
        expect(validateCreditCardNumber('7777777')).toBe(false);
        expect(validateCreditCardNumber('1111$%11111 1111')).toBe(false);
        expect(validateCreditCardNumber('12345678901234567')).toBe(false);
    });
});

describe('validateDateEuro', () => {
    test('date is valid', () => {
        expect(validateDateEuro('12.02.2024')).toBe(true);
        expect(validateDateEuro('01.01.0001')).toBe(true);
        expect(validateDateEuro('31.02.2000')).toBe(true);
        expect(validateDateEuro('31.12.1234')).toBe(true);
    });

    test('date is not valid', () => {
        expect(validateDateEuro('00.00.0000')).toBe(false);
        expect(validateDateEuro('12-12-2000')).toBe(false);
        expect(validateDateEuro('2000.31.12')).toBe(false);
        expect(validateDateEuro('32.13.20000')).toBe(false);
        expect(validateDateEuro('df.df.q$er')).toBe(false);
    });
});

describe('validateDateISO8601', () => {
    test('date is valid', () => {
        expect(validateDateISO8601('2024-02-12')).toBe(true);
        expect(validateDateISO8601('0001-01-01')).toBe(true);
        expect(validateDateISO8601('2000-02-31')).toBe(true);
        expect(validateDateISO8601('1234-12-31')).toBe(true);
    });

    test('date is not valid', () => {
        expect(validateDateISO8601('12-02-2000')).toBe(false);
        expect(validateDateISO8601('2000.02.12')).toBe(false);
        expect(validateDateISO8601('20000-13-32')).toBe(false);
        expect(validateDateISO8601('0000-00-00')).toBe(false);
        expect(validateDateISO8601('dfdf-q$-er')).toBe(false);
    });
});

describe('validatePhoneNumber', () => {
    test('phone number is valid', () => {
        expect(validatePhoneNumber('+00(00)0000-0000')).toBe(true);
        expect(validatePhoneNumber('+99(99)9999-9999')).toBe(true);
    });

    test('phone number is not valid', () => {
        expect(validatePhoneNumber('+000000000000')).toBe(false);
        expect(validatePhoneNumber('38(67)1234-5678')).toBe(false);
        expect(validatePhoneNumber('+380(67)1234-5678')).toBe(false);
        expect(validatePhoneNumber('+38(6)1234-5678')).toBe(false);
        expect(validatePhoneNumber('+38(67)123-5678')).toBe(false);
        expect(validatePhoneNumber('+38(67)12345-678')).toBe(false);
    });
});

describe('validateNumber255', () => {
    test('number is less or equals 255', () => {
        expect(validateNumber255('1')).toBe(true);
        expect(validateNumber255('255')).toBe(true);
        expect(validateNumber255('199')).toBe(true);
    });

    test('number is more than 255 or equals/less 0', () => {
        expect(validateNumber255('0')).toBe(false);
        expect(validateNumber255('-1')).toBe(false);
        expect(validateNumber255('256')).toBe(false);
        expect(validateNumber255('1000')).toBe(false);
        expect(validateNumber255('10.25')).toBe(false);
        expect(validateNumber255('12abc')).toBe(false);
    });
})