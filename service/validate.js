const validateEcmascriptText = text => {
    const  pattern = /^ *ecmascript([1-9]|1[0-6])?$/i
    return pattern.test(text);
}

const validateDomainZone = text => {
    const pattern = /^(\w|[.-])+\.(com|org|il)$/i;
    return pattern.test(text);
}

const validateCreditCardNumber = text => {
    const pattern = /^\d{8,16}$/
    return pattern.test(text);
}

const validateDateEuro = text => {
    const pattern = /^(0[1-9]|[12][0-9]|3[01])\.(0[1-9]|1[0-2])\.\d{4}$/
    return pattern.test(text);
}

const validateDateISO8601 = text => {
    const pattern = /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01])$/
    return pattern.test(text);
}

const validatePhoneNumber = text => {
    const pattern = /^\+\d{2}\(\d{2}\)\d{4}-\d{4}$/
    return pattern.test(text);
}

const validateNumber255 = text => {
    const pattern = /^([1-9]|[1-9][0-9]|1[0-9][0-9]|2[0-4][0-9]|25[0-5])$/
    return pattern.test(text);
}

module.exports = {validateEcmascriptText, validateDomainZone,
    validateCreditCardNumber, validateDateEuro, validateDateISO8601, validatePhoneNumber, validateNumber255};