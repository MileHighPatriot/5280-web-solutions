import { type ShapeJob, solve } from "./shape";

// Works out letter shapes away from the page, so scrolling and typing never wait for it.
type Asked = MessageEvent<ShapeJob & { id: number }>;
const here = self as unknown as {
  onmessage: (event: Asked) => void;
  postMessage: (message: unknown, transfer?: Transferable[]) => void;
};

here.onmessage = ({ data }) => {
  const map = solve(data);
  here.postMessage({ id: data.id, map }, [map.buffer]);
};
here.postMessage({ ready: true });
