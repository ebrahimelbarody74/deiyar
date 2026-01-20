function checkAppInstalled(path) {
  // Attempt to open the app using its custom URL scheme
  try {
    // console.log(path);
    // fb5836017918192673439 || db985492237412 this is id from ios app  to open the app using its custom URL scheme
    window.location.href = `https://n-ph.co/${path}`;
    // "https://apps.apple.com/app/nasser-pharmacy/id1214708049"
    // Wait for a short duration, then check if the window has changed
    // setTimeout(() => {
    //   // If the window location hasn't changed, the app is not installed
    //   if (window.location.href === `https://n-ph.co/${path}`) {
    //     console.log("App is not installed");
    //     window.location.href =
    //       "https://apps.apple.com/app/nasser-pharmacy/id1214708049";
    //   } else {
    //     console.log("App is installed");
    //     window.location.href = `https://n-ph.co/${path}`;
    //   }
    // }, 2000); // Adjust the duration as needed
  } catch (error) {
    console.log(error, "Failed to open app");
  }
}
export default checkAppInstalled;
