import { useLayoutEffect, useRef, useState } from "preact/hooks";
import { bankIdAuth, BankIdAuthResponse } from "@/actions";
import { Shake, SvgQrCode } from "@/components";
import "./BankId.css";

interface BankIdProps {
  loading?: boolean;
  onSuccess?: (response: BankIdAuthResponse) => void;
  onFail?: (response?: BankIdAuthResponse) => void;
  onStateChange?: (response: BankIdAuthResponse) => void;
}

export const BankId = ({ loading = true, onSuccess, onFail, onStateChange }: BankIdProps) => {
  const [state, setState] = useState<BankIdAuthResponse>();
  const [shake, setShake] = useState(false);
  const abortRef = useRef<any>();
  const timerRef = useRef<any>();

  useLayoutEffect(() => {
    if (loading) {
      onAuth();
      return () => {
        onClear();
      };
    }
  }, [loading]);

  useLayoutEffect(() => {
    if (state) {
      onStateChange?.(state);
    }
  }, [state]);

  async function onAuth(orderRef?: string) {
    abortRef.current?.abort();
    abortRef.current = new AbortController();

    let shouldRetry = false;

    try {
      const response = await bankIdAuth(orderRef, abortRef.current);
  
      switch (response.status) {
        case "pending":
          shouldRetry = true;
          orderRef = response.orderRef;
          break;
        case "failed":
          if (response.hintCode == "startFailed") {
            shouldRetry = true;
            orderRef = undefined;
          } else {
            onFail?.(response);
            setShake(true);
          }
          break;
        case "complete":
          onSuccess?.(response);
          break;
      }

      // Update current state.
      setState(response);

      if (shouldRetry) {
        clearTimeout(timerRef.current);
        timerRef.current = setTimeout(async () => {
          await onAuth(orderRef);
        }, 1000);
      }
    } catch {
      onFail?.();
      setShake(true);
    }
  }

  function onClear() {
    abortRef.current?.abort();
    clearTimeout(timerRef.current);
  }

  return !!state && (
    <div class={`bankid` + (state.hintCode == "userSign" ? " state-pending" : "")}>
      <Shake shake={shake} onShake={() => setShake(false)}>
        <div class="bankid-qrcode">
          <SvgQrCode value={state.authCode} width={160}/>
        </div>
      </Shake>
      {false && state?.authCode}
    </div>
  );
}
