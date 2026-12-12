
const validateBody = (body, schema) => {
  const errors = {};
  for (const [field, check] of Object.entries(schema)) {
    if (!check(body[field])) {
      errors[field] = 'Invalid input'
    }
  }
  return { valid: !Object.keys(errors).length, errors };
}

module.exports = {validateBody}
