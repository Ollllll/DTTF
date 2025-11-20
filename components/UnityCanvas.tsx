import { useEffect, useState } from "react";
import { Unity, useUnityContext } from "react-unity-webgl";

type Props = {
  finger_x: string;
  finger_y: string;
  width: number;
  height: number;
  click: boolean;
};
export default function UnityCanvas({
  finger_x,
  finger_y,
  width,
  height,
  click,
}: Props) {
  const { unityProvider, sendMessage, isLoaded, loadingProgression } =
    useUnityContext({
      loaderUrl: "/unity/unitybutton/Build/unitybutton.loader.js",
      dataUrl: "/unity/unitybutton/Build/unitybutton.data",
      frameworkUrl: "/unity/unitybutton/Build/unitybutton.framework.js",
      codeUrl: "/unity/unitybutton/Build/unitybutton.wasm",
    });

  useEffect(() => {
    if (finger_x !== "0") {
      sendMessage(
        "Button",
        "UpdateFingerPosition",
        `${finger_x},${finger_y},${click}`,
      );
    }
  }, [finger_x]);

  return (
    <div style={{ zIndex: 1, position: "absolute" }}>
      {!isLoaded && (
        <p>Loading Unity... {Math.round(loadingProgression * 100)}%</p>
      )}
      <Unity
        unityProvider={unityProvider}
        style={{ width: width, height: height, border: "2px solid black" }}
      />
    </div>
  );
}
