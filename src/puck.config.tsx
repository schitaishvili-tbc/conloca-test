import type { Config } from '@puckeditor/core';

const config: Config = {
  components: {
    Heading: {
      fields: {
        text: { type: 'text' },
      },
      defaultProps: {
        text: 'Hello, World!',
      },
      render: ({ text }) => <h1>{text}</h1>,
    },
  },
};

export default config;
