export type Role = "athlete" | "coach";
export type User = { name: string; email: string; role: Role };
type Account = User & { hash: string };
type Store = { accounts: Account[]; remembered?: string };
const key = "stride.mockAuth.v1";
const delay = (ms = 600) => new Promise((resolve) => setTimeout(resolve, ms));
const normalize = (email: string) => email.trim().toLowerCase();

// Placeholder only. Replace this local simulation with real authentication before launch.
// Works on a LAN preview even when secure-context browser APIs are unavailable.
function hash(value: string) {
  let result = 2166136261;
  for (let i = 0; i < value.length; i++)
    result = Math.imul(result ^ value.charCodeAt(i), 16777619);
  return (result >>> 0).toString(16);
}
const demo: Account = {
  name: "Alex",
  email: "demo@athlete.app",
  role: "athlete",
  hash: hash("Demo1234"),
};
function storage<T>(action: () => T): T {
  try {
    return action();
  } catch {
    throw new Error(
      "Browser storage is unavailable. Allow site data and try again.",
    );
  }
}
function read(): Store {
  return storage(() => {
    const raw = localStorage.getItem(key);
    if (raw) return JSON.parse(raw);
    const initial = { accounts: [demo] };
    localStorage.setItem(key, JSON.stringify(initial));
    return initial;
  });
}
function session(data: Store, account?: Account, remember = false) {
  storage(() => {
    data.remembered = remember ? account?.email : undefined;
    if (account && !remember) sessionStorage.setItem(key, account.email);
    else sessionStorage.removeItem(key);
    localStorage.setItem(key, JSON.stringify(data));
  });
}
export function getCurrentUser(): User | null {
  const data = read();
  const email = storage(() => sessionStorage.getItem(key)) || data.remembered;
  const account = data.accounts.find((a) => a.email === email);
  if (!account) return null;
  const { name, role } = account;
  return { name, email: account.email, role };
}
export async function signUp(user: User, password: string) {
  await delay();
  const data = read(),
    email = normalize(user.email);
  if (data.accounts.some((a) => a.email === email))
    throw new Error("An account with this email already exists.");
  const account = {
    ...user,
    name: user.name.trim(),
    email,
    hash: hash(password),
  };
  data.accounts.push(account);
  session(data, account, true);
}
export async function signIn(
  email: string,
  password: string,
  remember: boolean,
) {
  await delay();
  const data = read();
  const account = data.accounts.find(
    (a) => a.email === normalize(email) && a.hash === hash(password),
  );
  if (!account)
    throw new Error("That email and password don't match. Try again.");
  session(data, account, remember);
}
export async function signOut() {
  await delay();
  session(read());
}
export async function socialSignIn() {
  await delay(1000);
  session(read(), demo, true);
}
export async function sendResetEmail() {
  await delay();
}
export async function sendPhoneCode(phone: string) {
  await delay();
  if (
    !/^\+?[\d ()-]+$/.test(phone.trim()) ||
    !/^\d{7,15}$/.test(phone.replace(/\D/g, ""))
  )
    throw new Error("Enter a valid phone number with 7 to 15 digits.");
}
export async function verifyPhoneCode(code: string) {
  await delay();
  if (code !== "123456") throw new Error("That code doesn't match. Try again.");
  session(read(), demo, true);
}

export function journalId(user: User) {
  return user.email === demo.email ? "demo" : "local:" + user.email;
}
