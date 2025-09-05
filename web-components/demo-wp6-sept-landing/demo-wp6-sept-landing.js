
export class LandingPresenter {
    constructor(element, invalidate)
    {
        this.element = element;
        this.invalidate = invalidate;
        let urlParts = window.location.hash.split("/");
        this.currentPage = urlParts[2];
        this.invalidate();
    }
    beforeRender(){
    }
    afterRender(){
        if(!this.currentPage){
            this.element.innerHTML = "<div>Your code here</div>";
        }
    }
    async navigateInternal(targetElement, pageName){
         const pageUrl = assistOS.space.id + "/" + "demoWP6Sept" + "/" + pageName;
         await assistOS.UI.changeToDynamicPage("demo-wp6-sept-landing", pageUrl);
    }
}