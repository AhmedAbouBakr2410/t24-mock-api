const express = require("express");
const router = express.Router();
const {
  err, validateDate, required,
  validateStringField, validateNumberField,
  validateConsumerInfo
} = require("./validators");

// ─── Shared response wrapper ─────────────────────────────────────────────────

const successResponse = (endpoint) => ({
  accept: true,
  status: "SUCCESS",
  responseCode: "00",
  responseMessage: `${endpoint} processed successfully`,
  timestamp: new Date().toISOString()
});

const errorResponse = (errors) => ({
  accept: false,
  status: "ERROR",
  responseCode: "01",
  errors
});

// ════════════════════════════════════════════════════════════════════════════
// 1. AddNewCI
// ════════════════════════════════════════════════════════════════════════════
router.post("/AddNewCI", (req, res) => {
  const b = req.body;
  const errors = [];

  // Top-level
  if (b.accept === undefined || b.accept === null) errors.push(err("accept"));

  // accountInformation
  const ai = b.accountInformation;
  if (!ai) {
    errors.push(err("accountInformation"));
  } else {
    if (!ai.accountNumber) errors.push(err("accountNumber"));
    const issuedErr = validateDate(ai.issuedDate, "issuedDate"); if (issuedErr) errors.push(issuedErr);
    const ptErr = validateStringField(ai.productType, "productType"); if (ptErr) errors.push(ptErr);
    const plErr = validateNumberField(ai.productLimit, "productLimit"); if (plErr) errors.push(plErr);
    const saErr = validateStringField(ai.salaryAssigned, "salaryAssigned"); if (saErr) errors.push(saErr);
    const psErr = validateStringField(ai.productStatus, "productStatus"); if (psErr) errors.push(psErr);
    const iaErr = validateNumberField(ai.installmentAmount, "installmentAmount"); if (iaErr) errors.push(iaErr);
    const pfErr = validateStringField(ai.paymentFrequency, "paymentFrequency"); if (pfErr) errors.push(pfErr);
    const stErr = validateStringField(ai.securityType, "securityType"); if (stErr) errors.push(stErr);
    const dpErr = validateNumberField(ai.downPayment, "downPayment"); if (dpErr) errors.push(dpErr);
    const bpErr = validateNumberField(ai.balloonPayment, "balloonPayment"); if (bpErr) errors.push(bpErr);
    const daErr = validateNumberField(ai.dispensedAmount, "dispensedAmount"); if (daErr) errors.push(daErr);
    const miaErr = validateNumberField(ai.maxInstallmentAmount, "maxInstallmentAmount"); if (miaErr) errors.push(miaErr);
    const sptErr = validateStringField(ai.subProductType, "subProductType"); if (sptErr) errors.push(sptErr);
    const noiErr = validateNumberField(ai.numberOfInstallments, "numberOfInstallments"); if (noiErr) errors.push(noiErr);
    const pedErr = validateDate(ai.productExpiryDate, "productExpiryDate"); if (pedErr) errors.push(pedErr);
  }

  const ccdErr = validateDate(b.currentCycleDate, "currentCycleDate"); if (ccdErr) errors.push(ccdErr);
  const lapErr = validateNumberField(b.lastAmountPaid, "lastAmountPaid"); if (lapErr) errors.push(lapErr);
  const ccsErr = validateStringField(b.currentCycleStatus, "currentCycleStatus"); if (ccsErr) errors.push(ccsErr);
  const obErr = validateNumberField(b.outstandingBalance, "outstandingBalance"); if (obErr) errors.push(obErr);
  const pdbErr = validateNumberField(b.pastDueBalance, "pastDueBalance"); if (pdbErr) errors.push(pdbErr);
  const aodErr = validateDate(b.asOfDate, "asOfDate"); if (aodErr) errors.push(aodErr);

  errors.push(...validateConsumerInfo(b.consumerInformation));

  if (errors.length > 0) return res.status(400).json(errorResponse(errors));
  return res.status(200).json(successResponse("AddNewCI"));
});

// ════════════════════════════════════════════════════════════════════════════
// 2. MaintainAccountCycles
// ════════════════════════════════════════════════════════════════════════════
router.post("/maintainaccountcycles", (req, res) => {
  const b = req.body;
  const errors = [];

  if (b.accept === undefined || b.accept === null) errors.push(err("accept"));

  const ai = b.accountInformation;
  if (!ai) {
    errors.push(err("accountInformation"));
  } else {
    if (!ai.accountNumber) errors.push(err("accountNumber"));
    const issuedErr = validateDate(ai.issuedDate, "issuedDate"); if (issuedErr) errors.push(issuedErr);
    const ptErr = validateStringField(ai.productType, "productType"); if (ptErr) errors.push(ptErr);
    const psErr = validateStringField(ai.productStatus, "productStatus"); if (psErr) errors.push(psErr);
    const pfErr = validateStringField(ai.paymentFrequency, "paymentFrequency"); if (pfErr) errors.push(pfErr);
    const saErr = validateStringField(ai.salaryAssigned, "salaryAssigned"); if (saErr) errors.push(saErr);
    const stErr = validateStringField(ai.securityType, "securityType"); if (stErr) errors.push(stErr);
    const sptErr = validateStringField(ai.subProductType, "subProductType"); if (sptErr) errors.push(sptErr);
  }

  const ccdErr = validateDate(b.currentCycleDate, "currentCycleDate"); if (ccdErr) errors.push(ccdErr);
  const ccsErr = validateStringField(b.currentCycleStatus, "currentCycleStatus"); if (ccsErr) errors.push(ccsErr);
  const obErr = validateNumberField(b.outstandingBalance, "outstandingBalance"); if (obErr) errors.push(obErr);
  const pdbErr = validateNumberField(b.pastDueBalance, "pastDueBalance"); if (pdbErr) errors.push(pdbErr);
  const aodErr = validateDate(b.asOfDate, "asOfDate"); if (aodErr) errors.push(aodErr);

  errors.push(...validateConsumerInfo(b.consumerInformation));

  if (errors.length > 0) return res.status(400).json(errorResponse(errors));
  return res.status(200).json(successResponse("MaintainAccountCycles"));
});

// ════════════════════════════════════════════════════════════════════════════
// 3. DefaultingAccount
// ════════════════════════════════════════════════════════════════════════════
router.post("/defaultingaccount", (req, res) => {
  const b = req.body;
  const errors = [];

  if (b.accept === undefined || b.accept === null) errors.push(err("accept"));

  const ai = b.accountInformation;
  if (!ai) {
    errors.push(err("accountInformation"));
  } else {
    if (!ai.accountNumber) errors.push(err("accountNumber"));
    const ptErr = validateStringField(ai.productType, "productType"); if (ptErr) errors.push(ptErr);
    const psErr = validateStringField(ai.productStatus, "productStatus"); if (psErr) errors.push(psErr);
    const sptErr = validateStringField(ai.subProductType, "subProductType"); if (sptErr) errors.push(sptErr);
  }

  const ccdErr = validateDate(b.currentCycleDate, "currentCycleDate"); if (ccdErr) errors.push(ccdErr);
  const ccsErr = validateStringField(b.currentCycleStatus, "currentCycleStatus"); if (ccsErr) errors.push(ccsErr);
  const obErr = validateNumberField(b.outstandingBalance, "outstandingBalance"); if (obErr) errors.push(obErr);
  const pdbErr = validateNumberField(b.pastDueBalance, "pastDueBalance"); if (pdbErr) errors.push(pdbErr);
  const aodErr = validateDate(b.asOfDate, "asOfDate"); if (aodErr) errors.push(aodErr);

  // defaultingaccount: applicantType NOT required in consumerInformation
  errors.push(...validateConsumerInfo(b.consumerInformation, false));

  if (errors.length > 0) return res.status(400).json(errorResponse(errors));
  return res.status(200).json(successResponse("DefaultingAccount"));
});

// ════════════════════════════════════════════════════════════════════════════
// 4. UpdateDefault
// ════════════════════════════════════════════════════════════════════════════
router.post("/updatedefault", (req, res) => {
  const b = req.body;
  const errors = [];

  if (b.accept === undefined || b.accept === null) errors.push(err("accept"));

  // identityInfo at top level
  const ii = b.identityInfo;
  if (!ii) {
    errors.push(err("identityInfo"));
  } else {
    const idTypeErr = validateNumberField(ii.idType, "idType"); if (idTypeErr) errors.push(idTypeErr);
    const idNumErr = required(ii.idNumber, "idNumber"); if (idNumErr) errors.push(idNumErr);
  }

  if (!b.accountNumber) errors.push(err("accountNumber"));
  const ptErr = validateStringField(b.productType, "productType"); if (ptErr) errors.push(ptErr);
  const dsErr = validateStringField(b.defaultStatus, "defaultStatus"); if (dsErr) errors.push(dsErr);
  const ddErr = validateDate(b.defaultDate, "defaultDate"); if (ddErr) errors.push(ddErr);

  if (errors.length > 0) return res.status(400).json(errorResponse(errors));
  return res.status(200).json(successResponse("UpdateDefault"));
});

// ════════════════════════════════════════════════════════════════════════════
// 5. SettleDefault
// ════════════════════════════════════════════════════════════════════════════
router.post("/settledefault", (req, res) => {
  const b = req.body;
  const errors = [];

  if (b.accept === undefined || b.accept === null) errors.push(err("accept"));

  const ii = b.identityInfo;
  if (!ii) {
    errors.push(err("identityInfo"));
  } else {
    const idTypeErr = validateNumberField(ii.idType, "idType"); if (idTypeErr) errors.push(idTypeErr);
    const idNumErr = required(ii.idNumber, "idNumber"); if (idNumErr) errors.push(idNumErr);
  }

  if (!b.accountNumber) errors.push(err("accountNumber"));
  const ptErr = validateStringField(b.productType, "productType"); if (ptErr) errors.push(ptErr);
  const dsErr = validateStringField(b.defaultStatus, "defaultStatus"); if (dsErr) errors.push(dsErr);
  const ddErr = validateDate(b.defaultDate, "defaultDate"); if (ddErr) errors.push(ddErr);

  // Cross-field: settledefault must have defaultStatus = "FS"
  if (b.defaultStatus && b.defaultStatus !== "FS") {
    errors.push(err("defaultStatus", `<defaultStatus> must be "FS" for settledefault`));
  }

  if (errors.length > 0) return res.status(400).json(errorResponse(errors));
  return res.status(200).json(successResponse("SettleDefault"));
});

// ════════════════════════════════════════════════════════════════════════════
// 6. CloseAccount
// ════════════════════════════════════════════════════════════════════════════
router.post("/closeaccount", (req, res) => {
  const b = req.body;
  const errors = [];

  if (b.accept === undefined || b.accept === null) errors.push(err("accept"));

  const ai = b.accountInformation;
  if (!ai) {
    errors.push(err("accountInformation"));
  } else {
    if (!ai.accountNumber) errors.push(err("accountNumber"));
    const ptErr = validateStringField(ai.productType, "productType"); if (ptErr) errors.push(ptErr);
    const psErr = validateStringField(ai.productStatus, "productStatus"); if (psErr) errors.push(psErr);
    const sptErr = validateStringField(ai.subProductType, "subProductType"); if (sptErr) errors.push(sptErr);

    // Cross-field: closeaccount must have productStatus = "C"
    if (ai.productStatus && ai.productStatus !== "C") {
      errors.push(err("productStatus", `<productStatus> must be "C" for closeaccount`));
    }
  }

  const ccdErr = validateDate(b.currentCycleDate, "currentCycleDate"); if (ccdErr) errors.push(ccdErr);
  const ccsErr = validateStringField(b.currentCycleStatus, "currentCycleStatus"); if (ccsErr) errors.push(ccsErr);
  const obErr = validateNumberField(b.outstandingBalance, "outstandingBalance"); if (obErr) errors.push(obErr);
  const aodErr = validateDate(b.asOfDate, "asOfDate"); if (aodErr) errors.push(aodErr);

  errors.push(...validateConsumerInfo(b.consumerInformation));

  if (errors.length > 0) return res.status(400).json(errorResponse(errors));
  return res.status(200).json(successResponse("CloseAccount"));
});

module.exports = router;
