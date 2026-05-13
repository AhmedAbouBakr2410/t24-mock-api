// ─── Helpers ────────────────────────────────────────────────────────────────

const isValidDate = (val) => /^\d{2}\/\d{2}\/\d{4}$/.test(val);

const isString = (val) => typeof val === "string";

const isNumber = (val) => typeof val === "number" && !isNaN(val);

const isBoolean = (val) => typeof val === "boolean";

// String-type fields (must be strings)
const STRING_FIELDS = [
  "productType", "applicantType", "productStatus", "subProductType",
  "defaultStatus", "currentCycleStatus", "securityType",
  "salaryAssigned", "paymentFrequency"
];

// ─── Error builder ───────────────────────────────────────────────────────────

const err = (tag, msg) => ({ tag, message: msg || `Value required for tag <${tag}>` });

// ─── Date fields validation ──────────────────────────────────────────────────

const validateDate = (value, fieldName) => {
  if (!value) return err(fieldName);
  if (!isValidDate(value)) return err(fieldName, `Invalid date format for <${fieldName}>. Expected DD/MM/YYYY`);
  return null;
};

// ─── Generic required field ──────────────────────────────────────────────────

const required = (value, fieldName) => {
  if (value === undefined || value === null || value === "") return err(fieldName);
  return null;
};

// ─── Type check for string-typed enum fields ─────────────────────────────────

const validateStringField = (value, fieldName) => {
  if (value === undefined || value === null || value === "") return err(fieldName);
  if (!isString(value)) return err(fieldName, `<${fieldName}> must be a string value`);
  return null;
};

// ─── Type check for numeric fields ──────────────────────────────────────────

const validateNumberField = (value, fieldName) => {
  if (value === undefined || value === null) return err(fieldName);
  if (!isNumber(value)) return err(fieldName, `<${fieldName}> must be a numeric value`);
  return null;
};

// ─── Identity Info ───────────────────────────────────────────────────────────

const validateIdentityInfo = (info) => {
  const errors = [];
  if (!info) { errors.push(err("identityInfo")); return errors; }
  const idTypeErr = validateNumberField(info.idType, "idType");
  if (idTypeErr) errors.push(idTypeErr);
  const idNumErr = required(info.idNumber, "idNumber");
  if (idNumErr) errors.push(idNumErr);
  return errors;
};

// ─── Consumer Information ────────────────────────────────────────────────────

const validateConsumerInfo = (consumers, requireApplicantType = true) => {
  const errors = [];
  if (!consumers || !Array.isArray(consumers) || consumers.length === 0) {
    errors.push(err("consumerInformation"));
    return errors;
  }
  consumers.forEach((c, i) => {
    const idErrors = validateIdentityInfo(c.identityInfo);
    errors.push(...idErrors);
    if (requireApplicantType) {
      const atErr = validateStringField(c.applicantType, `consumerInformation[${i}].applicantType`);
      if (atErr) errors.push(atErr);
    }
  });
  return errors;
};

module.exports = {
  isValidDate, isString, isNumber, isBoolean,
  STRING_FIELDS, err, validateDate, required,
  validateStringField, validateNumberField,
  validateIdentityInfo, validateConsumerInfo
};
