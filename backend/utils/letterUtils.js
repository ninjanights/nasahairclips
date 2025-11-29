const otpStoreForLetter = new Map();

// generate otp
export const generateOTPForLetter = () =>
  Math.floor(100000 + Math.random() * 900000).toString();

// save otp
export const saveLetterOtp = (email, otp) => {
  otpStoreForLetter.set(email, {otp, createdAt: Date.now()});
  setTimeout(() => otpStoreForLetter.delete(email), 5 * 60 * 1000); // auto expire
};

// check otp if still valid
export const getIfExistingOtp = (email) => {
  const record = otpStoreForLetter.get(email);
  if (!record) return null;

  const now = Date.now();
  const diff = (now - record.createdAt) / 1000;
  if (diff < 300) {
    return record;
  }
  otpStoreForLetter.delete(email);
  return null;
};

// verify otp
export const verifyLetterOtp = async (email, otp) => {
  const record = getIfExistingOtp(email);
  if (record && record.otp === otp) {
    otpStoreForLetter.delete(email); // remove after use
    return true;
  }
  return false;
};
