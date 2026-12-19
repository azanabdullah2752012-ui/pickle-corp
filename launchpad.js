'use strict';

(function () {
  var form = document.getElementById('launchpad-form');
  var nameInput = document.getElementById('project-name');
  var title = document.getElementById('result-title');
  var summary = document.getElementById('result-summary');
  var details = document.getElementById('result-details');
  var status = document.getElementById('lp-status');
  var emailLink = document.getElementById('email-brief');
  var copyButton = document.getElementById('copy-brief');
  var currentBrief = '';

  var labels = {
    type: {
      experience: 'Digital experience',
      tool: 'Useful tool',
      system: 'Custom system'
    },
    audience: {
      students: 'Students & clubs',
      founders: 'Founders & teams',
      creators: 'Creators & communities',
      everyone: 'Audience to narrow down'
    },
    favour: {
      visibility: 'Visibility',
      knowledge: 'Knowledge',
      network: 'Network',
      open: 'Let’s work it out'
    }
  };

  var typeCopy = {
    experience: 'A memorable digital experience with a clear point of view.',
    tool: 'A focused tool that makes one useful thing feel simple.',
    system: 'A custom system with enough depth to grow beyond a first release.'
  };

  function selected(name) {
    var input = form.querySelector('input[name="' + name + '"]:checked');
    return input ? input.value : '';
  }

  function escapeText(value) {
    return String(value).replace(/[&<>"']/g, function (character) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' })[character];
    });
  }

  function renderBrief(isGenerated) {
    var projectName = nameInput.value.trim() || 'An idea worth making real';
    var type = selected('type');
    var audience = selected('audience');
    var favour = selected('favour');
    var cleanName = escapeText(projectName);

    title.innerHTML = cleanName + '<span class="result-period">.</span>';
    summary.textContent = typeCopy[type] + ' Built for ' + labels.audience[audience].toLowerCase() + ', with a favour shaped around ' + labels.favour[favour].toLowerCase() + '.';
    details.innerHTML = '<div class="lp-detail"><b>Shape</b><span>' + labels.type[type] + '</span></div>' +
      '<div class="lp-detail"><b>For</b><span>' + labels.audience[audience] + '</span></div>' +
      '<div class="lp-detail"><b>Exchange</b><span>' + labels.favour[favour] + '</span></div>';
    status.textContent = isGenerated ? 'Brief ready' : 'Drafting';

    currentBrief = 'PICKLE LAUNCHPAD\n\n' + projectName + '\n\n' + typeCopy[type] + '\n\nFor: ' + labels.audience[audience] + '\nFavour: ' + labels.favour[favour] + '\n\nNext move: Define the smallest version that would make this idea useful in the real world.';
    emailLink.href = 'mailto:pickle.corp.studio@gmail.com?subject=' + encodeURIComponent('Launchpad brief: ' + projectName) + '&body=' + encodeURIComponent('Hi Pickle Corp,\n\n' + currentBrief + '\n\nI would like to talk about making this real.');
  }

  form.addEventListener('input', function () { renderBrief(false); });
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    renderBrief(true);
    document.querySelector('.lp-result').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });

  copyButton.addEventListener('click', function () {
    var original = copyButton.textContent;
    function copied() {
      copyButton.textContent = 'Copied ✓';
      window.setTimeout(function () { copyButton.textContent = original; }, 1800);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(currentBrief).then(copied).catch(function () { copyButton.textContent = 'Select & copy'; });
    } else {
      var area = document.createElement('textarea');
      area.value = currentBrief;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      try { document.execCommand('copy'); copied(); } catch (error) { copyButton.textContent = 'Select & copy'; }
      document.body.removeChild(area);
    }
  });

  renderBrief(false);
}());
