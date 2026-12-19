// The media and technologies come from data.js. Keep the decisions tied to a specific build.
export const cases = {
  'seercon': [
    ['Inside the frame', 'From above, the roof trusses hide much of the crane. I made the trusses lift together so visitors can trace the rails along the columns and see where the hoist sits on the bridge.'],
    ['Moving parts', 'I linked the hoist cables to the hook so they extend as it descends. Two exhaust fans turn behind fixed guards on the back wall. Visitors can pause the machinery to inspect the details.'],
    ['The same two views without WebGL', 'I rendered both views from the same scene as WebP images. The view switch still works if the browser can’t run the 3D renderer.']
  ],
  'chef-academy': [
    ['Six languages, one migration', 'A course could have several legacy addresses, and the same slug could mean something different in another language. I mapped 3,474 Joomla URLs to redirect targets and resolved 26 conflicts between translated routes and taxonomies in Polylang.'],
    ['A booking belongs to an intake', 'I made the selected course date determine which form a student sees. Available dates lead to enrolment. A full date opens a waitlist, and the plugin alerts staff when five requests are pending.'],
    ['Keeping the handoff visible', 'I stored applications in custom MySQL tables and added admin notifications so staff could look up the original entry independently of the email. I also audited 72 Stripe links used for deposits.']
  ],
  'n8n-workflow-hub': [
    ['The repeated work', 'Each month the same client metrics had to make their way from a spreadsheet into a presentation and an email. I built a 15-node n8n workflow to handle those steps.'],
    ['Where the model fits', 'The workflow reads Sheets and calculates the metrics first. I used a local model running through Ollama to prepare chart data from those results.'],
    ['Delivery', 'The pipeline creates a presentation, sends the report via Gmail and records the delivery in Sheets. The workflow library includes a version you can inspect with credentials and private data removed.']
  ],
  'equinix-edge': [
    ['Two starting points', 'An engineer might know the total IT load. A planner might only have a rack count. I designed the interface around those two starting points so a visitor can use the information they already have.'],
    ['My scope', 'I implemented the inputs and capacity results in React and built the site with Vite. I also worked on the global region switcher, service menus and colour themes.']
  ],
  seaholm: [
    ['The constraint', 'A featured watch could appear in several collections as well as on its own product page. Large editorial photography needed room while shoppers still needed a direct path to the product.'],
    ['A reusable theme', 'I split collection layouts and featured products into reusable Liquid sections. The product template handles the detail view. The store team can change a feature without creating a new page template.']
  ],
  qrlytics: [
    ['The constraint', 'A printed code can outlast its campaign. I separated the fixed scan address from the destination it resolves to, so a campaign manager can change the target after print.'],
    ['Attribution', 'I built the Laravel and MySQL backend and a JavaScript dashboard that groups scan events by campaign, device and location. This build is shown as a staging preview.']
  ],
  'asl-gesture-interpreter': [
    ['Processing on the phone', 'I connected the Android camera feed to hand tracking and a TensorFlow Lite classifier. Running recognition locally removes the need to upload each frame.'],
    ['Scope', 'The overlay displays recognised letters over the live camera feed. This prototype focuses on individual hand shapes. Continuous sign-language translation is outside its scope.']
  ],
  'ovelo-theme': [
    ['Product media', 'I combined six photographs and a demonstration video in one responsive gallery so customers could inspect the machine and see it in use.'],
    ['Bundle selection', 'I checked the product page and cart against each other for the selected variant, bundle image and price. The storefront requires a password, so I’ve included a preview here.']
  ]
};
