import { Config, PixelStreaming } from '@epicgames-ps/lib-pixelstreamingfrontend-ue5.3';
import { Application, PixelStreamingApplicationStyle, UIElementCreationMode } from '@epicgames-ps/lib-pixelstreamingfrontend-ui-ue5.3';

export default class QTUePixScene {
  constructor (options) {
    this.options = options;
    const PixelStreamingApplicationStyles = new PixelStreamingApplicationStyle();
    PixelStreamingApplicationStyles.applyStyleSheet();

    const config = new Config({ useUrlParams: true});
    config.setFlagEnabled("AutoConnect", true);
    //config.setTextSetting("ss", "ws://localhost:8066")
    config.setTextSetting("ss", options.pixUrl)
    // Create a Native DOM delegate instance that implements the Delegate interface class
    const stream = new PixelStreaming(config);
    this.pixStream = stream;
    const application = new Application({
      stream,
      fullScreenControlsConfig: UIElementCreationMode.Disable,
      settingsPanelConfig:{
        isEnabled: false,
        visibilityButtonConfig: UIElementCreationMode.Disable
      },
      statsPanelConfig:{
        isEnabled: false,
        visibilityButtonConfig: UIElementCreationMode.Disable
      },
      onColorModeChanged: (isLightMode) => PixelStreamingApplicationStyles.setColorMode(isLightMode)
    });
    stream.addEventListener("handle_responses", this.handleResponse)
    document.getElementById(options.ueContainerId).appendChild(application.rootElement);
    document.getElementById('streamingVideo').style.left = '0px';
    document.getElementById('streamingVideo').style.top = '0px';
    document.getElementById(options.ueContainerId).style.display = true;
  }

  play() {
    this.pixStream.play();
  }

  sendMsg(msg) {
    this.pixStream.emitUIInteraction(msg);
  }

  close() {
    document.getElementById(this.options.ueContainerId).style.display = false;
    this.pixStream.disconnect();
  }

  handleResponse(res) {
    console.log(res)
  }
}