import * as sdk from '@hermes/plugin-sdk';
import { useLayoutEffect, useRef, useState } from 'react';
import { jsx } from 'react/jsx-runtime';
import { renderCard } from './card.mjs';

function OpenUIReply({ attrs, sessionId, streaming }) {
  const container = useRef(null);
  const [invalid, setInvalid] = useState(false);
  const program = attrs.program;
  useLayoutEffect(() => {
    if (streaming || invalid) return;
    const parent = container.current;
    try {
      const card = renderCard({ attrs: { program }, sessionId, streaming }, (id, message) => sdk.host.composer.submit(id, message));
      parent.append(card);
      return () => card.remove();
    } catch {
      setInvalid(true);
    }
  }, [program, sessionId, streaming, invalid]);
  return jsx('span', { ref: container, style: { display: 'block' }, children: streaming ? 'Preparing card…' : invalid ? 'Card unavailable. You can reply in text.' : null });
}

export default {
  id: 'hermes-openui',
  name: 'Hermes OpenUI',
  defaultEnabled: false,
  register(ctx) {
    if (!sdk.TRANSCRIPT_DIRECTIVE_AREA || typeof sdk.host?.composer?.submit !== 'function') return;
    ctx.register({ id: 'reply-card', area: sdk.TRANSCRIPT_DIRECTIVE_AREA, data: {
      name: 'hermes-openui',
      render: props => jsx(OpenUIReply, { ...props, key: props.attrs.program }),
    }});
  },
};
