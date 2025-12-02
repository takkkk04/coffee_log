$(function () {
    const STORAGE_KEY = "coffeeRecords";

    const today = new Date();
    let year = today.getFullYear();
    let month = today.getMonth();

    renderCalendar(year, month);

    function renderCalendar(year, month) {

        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);

        const start = firstDay.getDay();
        const daysInMonth = lastDay.getDate();

        let html = `
            <div class="cal_header">
                <button id="prev_month" class="month_btn"> < </button>
                <span class="cal_title">${year}年 ${month + 1}月</span>
                <button id="next_month" class="month_btn"> > </button>
            </div>
        
            <table class="cal">
                <tr>
                    <th>日</th><th>月</th><th>火</th><th>水</th>
                    <th>木</th><th>金</th><th>土</th>
                </tr>
        `;

        let dayCount = 0;

        //月初めが途中からの場合前に空白
        for (let i = 0; i < start; i++) {
            html += "<td></td>";
            dayCount++;
        };
        //1日から31日までの数字
        for (let day = 1; day <= daysInMonth; day++) {
            const dateStr = //そのマスがいつの日付かのデータ
                `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
            html += `<td class="day" data-date="${dateStr}">${day}</td>`;
            dayCount++;

            if (dayCount % 7 === 0) html += "</tr><tr>";
        };

        html += "</tr></table>";

        $("#calendar").html(html);
    };

    $("#calendar").on("click", "#prev_month", function(){
        month --;
        if(month < 0){
            month = 11;
            year --;
        };
        renderCalendar(year, month);
    });

    $("#calendar").on("click", "#next_month", function(){
        month ++;
        if(month > 11){
            month = 0;
            year ++;
        };
        renderCalendar(year, month);
    });


    $("#calendar").on("click", ".day", function () {
        const dateStr = $(this).data("date");
        console.log("クリックした日付", dateStr);

        //日付、曜日を読み込む
        $("#date").val(dateStr);
        const d = new Date(dateStr);
        const weekdayNames = ["日", "月", "火", "水", "木", "金", "土"];
        const w = weekdayNames[d.getDay()];
        $("#weekday").val(w);

        //まずフォームをクリア
        $("#weather").val("");
        $("#temp_min").val("");
        $("#temp_max").val("");
        $("#temp_sum").val("");
        $("#task_name").val("");
        $("#detail").val("");

        const allRecords = loadAllRecords();
        const rec = allRecords[dateStr];

        if(rec) {
            console.log("この日の記録あり", rec);
            $("#weather").val(rec.weather);
            $("#temp_min").val(rec.temp_min);
            $("#temp_max").val(rec.temp_max);
            $("#temp_sum").val(rec.temp_sum);
            $("#task_name").val(rec.task_name);
            $("#detail").val(rec.detail);
        } else {
            console.log("この日の記録なし");
        }

        $(".day").removeClass("selected-day");
        $(this).addClass("selected-day");
    });

    $("#save_button").on("click", function(){
        const date = $("#date").val();
        if (!date){
            alert("日付を選んでください");
            return;
        }

        const record = {
            date: date,
            weekday: $("#weekday").val(),
            weather: $("#weather").val(),
            temp_min: $("#temp_min").val(),
            temp_max: $("#temp_max").val(),
            temp_sum: $("#temp_sum").val(),
            task_name: $("#task_name").val(),
            detail: $("#detail").val(),
        };

        const allRecords = loadAllRecords();
        allRecords[date] = record;
        saveAllRecords(allRecords);
        alert("保存しました");
        console.log("保存データ", allRecords);
    });

    function loadAllRecords() {
        const json = localStorage.getItem(STORAGE_KEY);
        return json ? JSON.parse(json) :{};
    };

    function saveAllRecords (records) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
    };
});
