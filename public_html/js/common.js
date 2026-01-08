/* タッチイベントの拾い方を設定 */

(function($) {

    $.fn.setTouchStart = function(touchEventHandler) {

        var isTouch = ('ontouchstart' in window);

        // PC/SmartPhone両対応
        $(this).die('touchstart');
        $(this).live('touchstart', touchEventHandler);

        $(this).die('mousedown');
        $(this).live('mousedown', touchEventHandler);

        // SmartPhoneでもmouseイベントを拾ってしまう端末が存在するため、 
        // タッチできる環境(SmartPhone)であればマウス操作不可にする。
        if(isTouch){
            $(this).die('mousedown', touchEventHandler);
        }

    }

    $.fn.setTouchEnd = function(touchEventHandler) {

        var isTouch = ('ontouchstart' in window);

        // PC/SmartPhone両対応
        $(this).die('touchend');
        $(this).live('touchend', touchEventHandler);

        $(this).die('mouseup');
        $(this).live('mouseup', touchEventHandler);

        // SmartPhoneでもmouseイベントを拾ってしまう端末が存在するため、 
        // タッチできる環境(SmartPhone)であればマウス操作不可にする。
        if(isTouch){
            $(this).die('mouseup', touchEventHandler);
        }

    }

})(jQuery)