export default function log(msg: string) {
  console.log(`[${new Date().toISOString()}] ${msg}`);
}