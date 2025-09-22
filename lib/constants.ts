export const PASSWORD_MIN_LENGTH = 4;
export const PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*?[#?!@$%^&*-]).+$/   //소문자,대문자,특수문자를 모두 포함하게 한다
export const PASSWORD_REGEX_ERROR =  "비밀번호는 소문자, 대문자, 특수문자를 포함해야 합니다";