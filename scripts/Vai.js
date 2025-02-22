const vaiCMS = {
    space: process.env.VAI_CMS_SPACE_ID,
    accessToken: process.env.VAI_CMS_ACCESS_TOKEN,
    modelEntryId: 'VAI_MODEL_ENTRY'
  };

  async function initVAI() {
    const client = contentful.createClient({ space: vaiCMS.space, accessToken: vaiCMS.accessToken });
    try {
      const entry = await client.getEntry(vaiCMS.modelEntryId);
      document.getElementById('vai-model').setAttribute('gltf-model', `url(${entry.fields.modelUrl})`);
    } catch (error) { console.error('VAI CMS Error:', error); }

    if ('xr' in navigator) {
      navigator.xr.isSessionSupported('immersive-ar').then((supported) => {
        supported ? console.log('VAI: WebXR active') : enableARJSFallback();
      });
    } else { enableARJSFallback(); }
  }

  function enableARJSFallback() {
    console.log('VAI: Using AR.js fallback');
    document.querySelector('a-scene').setAttribute('arjs', 'sourceType: webcam;');
  }

  if (window.vercel) {
    window.vercel.enableEditMode({ cms: 'contentful', onContentUpdate: initVAI });
  }

  initVAI();