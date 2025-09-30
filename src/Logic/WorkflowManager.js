const WorkflowManager = {
  vendors: ["L&T", "Shapoorji Pallonji", "Hiranandani"],

  getNextVendor: (currentVendor) => {
    const currentIndex = WorkflowManager.vendors.indexOf(currentVendor);
    return currentIndex < WorkflowManager.vendors.length - 1
      ? WorkflowManager.vendors[currentIndex + 1]
      : null;
  },
};

export default WorkflowManager;
