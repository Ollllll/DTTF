export default function Timeout(time: number): AbortController {
  let controller = new AbortController();
  setTimeout(() => controller.abort(), time * 1000);
  return controller;
}
