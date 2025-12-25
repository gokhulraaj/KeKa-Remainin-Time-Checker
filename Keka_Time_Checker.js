javascript: (function() % 7 B async function fetchData() % 7 B
    let messages = 'MKN Machine%5Cn';
    try % 7 B
    const current_time = new Date();
    const TOKEN = % 60 Bearer $ % 7 BlocalStorage.getItem('access_token') % 7 D % 60;
    const URL = 'https://mitsogo.keka.com/k/attendance/api/mytime/attendance/summary'; console.log('Fetching URL:', URL); console.log('Authorization Token:', TOKEN);
    const response = await fetch(URL, % 7 B headers: % 7 B 'Authorization': TOKEN % 7 D % 7 D);
    if (!response.ok) % 7 B showAlert( % 60 Error: $ % 7 Bresponse.statusText % 7 D % 60, 'Alert');
    return; % 7 D
    const data = await response.json(); console.log('Fetched Data:', data);
    const yesterdayData = data.data % 5 Bdata.data.length - 1 % 5 D;
    const effective_hours = yesterdayData.totalEffectiveHours;
    const remaining_eff_hours = 8 - effective_hours;
    let last_in_time;
    let first_entry;
    if (Math.floor(yesterdayData.originalTimeEntries.length / 2) !== 0 % 7 C % 7 C yesterdayData.originalTimeEntries.length === 1) % 7 B last_in_time = new Date(yesterdayData.originalTimeEntries % 5 ByesterdayData.originalTimeEntries.length - 1 % 5 D.actualTimestamp); first_entry = new Date(yesterdayData.originalTimeEntries % 5 B0 % 5 D.actualTimestamp);
    const gross_completed_time = new Date(first_entry.getTime() + 9 * 60 * 60 * 1000);
    const eff_completed_time = new Date(last_in_time.getTime() + remaining_eff_hours * 60 * 60 * 1000);
    const eff_required = new Date(eff_completed_time.getTime() - current_time.getTime());
    const gross_required = new Date(gross_completed_time.getTime() - current_time.getTime()); messages += % 60 % 5 Cn You can leave office at $ % 7 BformatTime(eff_completed_time) % 7 D % 5 CnEffective time required $ % 7 BformatTimeDiff(eff_required) % 7 D % 60;
    const timeDiff = new Date(gross_completed_time.getTime() - eff_completed_time.getTime() + (60 * 60 * 1000));
    if (timeDiff.getTime() < 0) % 7 B messages += % 60 % 60; % 7 D
    else % 7 B messages += % 60 % 60; % 7 D % 7 D
    else % 7 B
    const eff_completed_time = new Date(current_time.getTime() + remaining_eff_hours * 60 * 60 * 1000); messages += % 60 % 5 CnWarning: last swipe is not recorded % 5 CnEffective hours will be completed at: $ % 7 BformatTime(eff_completed_time) % 7 D % 60; % 7 D % 7 D
    catch (exc) % 7 B messages += % 60 % 5 CnError: $ % 7 Bexc % 7 D % 60; % 7 D showAlert(messages, 'Attendance Summary'); % 7 D
    function formatTime(date) % 7 B
    let hours = date.getHours();
    let minutes = date.getMinutes();
    let seconds = date.getSeconds();
    const ampm = hours >= 12 ? % 27 PM % 27 : % 27 AM % 27; hours = hours % 25 12; hours = hours ? hours : 12; minutes = minutes < 10 ? % 270 % 27 + minutes : minutes; seconds = seconds < 10 ? % 270 % 27 + seconds : seconds;
    const strTime = hours + % 27: % 27 + minutes + % 27: % 27 + seconds + % 27 % 27 + ampm;
    return strTime; % 7 D
    function formatTimeDiff(timeDiff) % 7 B
    const days = Math.floor(timeDiff.getTime() / (1000 * 60 * 60 * 24));
    const hours = Math.floor((timeDiff.getTime() % 25(1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((timeDiff.getTime() % 25(1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((timeDiff.getTime() % 25(1000 * 60)) / 1000);
    let formattedTime = % 27 % 27;
    if (days > 0) % 7 B formattedTime += % 60 $ % 7 Bdays % 7 Dd % 60; % 7 D
    if (hours > 0) % 7 B formattedTime += % 60 $ % 7 Bhours % 7 D: % 60; % 7 D
    if (minutes > 0) % 7 B formattedTime += % 60 $ % 7 Bminutes % 7 D: % 60; % 7 D formattedTime += % 60 $ % 7 Bseconds % 7 D % 60;
    return formattedTime; % 7 D
    function showAlert(message, title) % 7 B
    const modal = document.createElement( % 27 div % 27);
    const modalContent = document.createElement( % 27 div % 27);
    const messageParagraph = document.createElement( % 27 p % 27); modal.style.position = % 27 fixed % 27; modal.style.zIndex = % 271000 % 27; modal.style.top = % 2755 px % 27; modal.style.left = % 2750 % 25 % 27; modal.style.transform = % 27 translateX(-50 % 25) % 27; modalContent.style.backgroundColor = % 27 rgba(171, 227, 255, 1) % 27; modalContent.style.padding = % 2712 px 16 px % 27; modalContent.style.borderRadius = % 2712 px % 27; modalContent.style.margin = % 270.5 rem % 27; modalContent.style.marginBottom = % 2712 px % 27; modalContent.style.border = % 272 px solid hsl(var (--color - h),
        var (--color - s),
        var (--color - l)); % 27; modalContent.style.borderStyle = % 27 solid % 27; modalContent.style.borderWidth = % 271 px % 27; modalContent.style.borderColor = % 27 rgba(126, 182, 193, 1) % 27; modalContent.style.fontFamily = % 27 sans - serif % 27; modalContent.style.fontSize = % 2714 px % 27; modalContent.style.width = % 27100 % 25 % 27; modalContent.style.textAlign = % 27 center % 27; modalContent.style.transition = % 27 opacity 1.5 s % 27; messageParagraph.style.color = % 27 rgba(15, 98, 138, 1) % 27; messageParagraph.innerText = message; modalContent.appendChild(messageParagraph); modal.appendChild(modalContent); document.body.appendChild(modal); setTimeout(() => % 7 B modalContent.style.opacity = % 270 % 27; setTimeout(() => document.body.removeChild(modal), 3000); % 7 D, 2500); % 7 D fetchData(); % 7 D)();
