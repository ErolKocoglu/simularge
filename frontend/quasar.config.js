import { configure } from 'quasar/wrappers';

export default configure((/* ctx */) => {
  return {
    boot: ['axios'],

    css: ['app.css'],

    extras: [
      'roboto-font',
      'material-icons',
    ],

    build: {
      target: { browser: ['es2019', 'edge88', 'firefox78', 'chrome87', 'safari13.1'] },
      vueRouterMode: 'history',
    },

    devServer: {
      port: 9000,
      open: false,
    },

    framework: {
      plugins: ['Notify', 'Dialog', 'Loading'],
    },
  };
});
