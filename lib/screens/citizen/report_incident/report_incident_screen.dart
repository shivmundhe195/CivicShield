import 'package:material_ui/material_ui.dart';
import 'package:image_picker/image_picker.dart';

class ReportIncidentScreen extends StatefulWidget {
  const ReportIncidentScreen({super.key});

  @override
  State<ReportIncidentScreen> createState() =>
      _ReportIncidentScreenState();
}

class _ReportIncidentScreenState extends State<ReportIncidentScreen> {
  static const Color primary = Color(0xFF7047EB);

  final formKey = GlobalKey<FormState>();
  final titleController = TextEditingController();
  final descriptionController = TextEditingController();
  final locationController = TextEditingController();
  final ImagePicker imagePicker = ImagePicker();

  String? selectedCategory;
  DateTime? incidentDate;
  TimeOfDay? incidentTime;
  bool anonymousReport = false;
  bool isPickingEvidence = false;

  final List<XFile> selectedPhotos = [];
  final List<XFile> selectedVideos = [];

  final categories = [
    'Theft',
    'Harassment',
    'Accident',
    'Missing Person',
    'Lost & Found',
    'Cyber Crime',
    'Domestic Violence',
    'Public Disturbance',
    'Other',
  ];

  @override
  void dispose() {
    titleController.dispose();
    descriptionController.dispose();
    locationController.dispose();
    super.dispose();
  }

  void showMessage(String message) {
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(content: Text(message)),
    );
  }

  Future<void> selectPhotos() async {
    final remaining = 6 - selectedPhotos.length;

    if (remaining <= 0) {
      showMessage('You can attach a maximum of 6 photos.');
      return;
    }

    try {
      setState(() {
        isPickingEvidence = true;
      });

      final files = await imagePicker.pickMultiImage();

      if (!mounted) return;

      if (files.isNotEmpty) {
        final available = 6 - selectedPhotos.length;
        final acceptedFiles = files.take(available).toList();

        setState(() {
          selectedPhotos.addAll(acceptedFiles);
        });

        if (files.length > available) {
          showMessage(
            'Only $available more photo(s) could be added. Maximum limit is 6.',
          );
        } else {
          showMessage('${acceptedFiles.length} photo(s) selected.');
        }
      }
    } catch (e) {
      if (mounted) {
        showMessage('Unable to select photos. Please try again.');
      }
    } finally {
      if (mounted) {
        setState(() {
          isPickingEvidence = false;
        });
      }
    }
  }

  Future<void> selectVideo() async {
    if (selectedVideos.length >= 6) {
      showMessage('You can attach a maximum of 6 videos.');
      return;
    }

    try {
      setState(() {
        isPickingEvidence = true;
      });

      final file = await imagePicker.pickVideo(
        source: ImageSource.gallery,
      );

      if (!mounted) return;

      if (file != null) {
        setState(() {
          selectedVideos.add(file);
        });

        showMessage('Video selected successfully.');
      }
    } catch (e) {
      if (mounted) {
        showMessage('Unable to select video. Please try again.');
      }
    } finally {
      if (mounted) {
        setState(() {
          isPickingEvidence = false;
        });
      }
    }
  }

  void removePhoto(int index) {
    setState(() {
      selectedPhotos.removeAt(index);
    });
  }

  void removeVideo(int index) {
    setState(() {
      selectedVideos.removeAt(index);
    });
  }

  Future<void> selectDate() async {
    final date = await showDatePicker(
      context: context,
      initialDate: DateTime.now(),
      firstDate: DateTime(2000),
      lastDate: DateTime.now(),
    );

    if (date != null) {
      setState(() {
        incidentDate = date;
      });
    }
  }

  Future<void> selectTime() async {
    final time = await showTimePicker(
      context: context,
      initialTime: TimeOfDay.now(),
    );

    if (time != null) {
      setState(() {
        incidentTime = time;
      });
    }
  }

  void submitReport() {
    if (!formKey.currentState!.validate()) {
      return;
    }

    if (selectedCategory == null) {
      showMessage('Please select an incident category.');
      return;
    }

    if (incidentDate == null || incidentTime == null) {
      showMessage('Please select incident date and time.');
      return;
    }

    showDialog(
      context: context,
      builder: (dialogContext) {
        return AlertDialog(
          icon: const Icon(
            Icons.info_outline_rounded,
            color: primary,
            size: 40,
          ),
          title: const Text('Demo Submission'),
          content: const Text(
            'Your report form is complete. No report or evidence has been sent to the police because the backend is not connected yet.',
          ),
          actions: [
            TextButton(
              onPressed: () {
                Navigator.pop(dialogContext);
              },
              child: const Text('OK'),
            ),
          ],
        );
      },
    );
  }

  InputDecoration fieldDecoration({
    required String hint,
    required IconData icon,
  }) {
    final colorScheme = Theme.of(context).colorScheme;

    return InputDecoration(
      hintText: hint,
      hintStyle: TextStyle(
        color: colorScheme.onSurfaceVariant,
      ),
      prefixIcon: Icon(
        icon,
        color: primary,
      ),
      filled: true,
      fillColor: colorScheme.surface,
      contentPadding: const EdgeInsets.symmetric(
        horizontal: 16,
        vertical: 17,
      ),
      border: OutlineInputBorder(
        borderRadius: BorderRadius.circular(15),
        borderSide: BorderSide(
          color: colorScheme.outlineVariant,
        ),
      ),
      enabledBorder: OutlineInputBorder(
        borderRadius: BorderRadius.circular(15),
        borderSide: BorderSide(
          color: colorScheme.outlineVariant,
        ),
      ),
      focusedBorder: OutlineInputBorder(
        borderRadius: BorderRadius.circular(15),
        borderSide: const BorderSide(
          color: primary,
          width: 1.5,
        ),
      ),
    );
  }

  Widget sectionTitle(String title, {String? subtitle}) {
    final textColor = Theme.of(context).colorScheme.onSurface;

    return Padding(
      padding: const EdgeInsets.only(bottom: 12),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(
            title,
            style: TextStyle(
              fontSize: 16,
              fontWeight: FontWeight.bold,
              color: textColor,
            ),
          ),
          if (subtitle != null) ...[
            const SizedBox(height: 4),
            Text(
              subtitle,
              style: const TextStyle(
                fontSize: 12,
                color: Colors.grey,
              ),
            ),
          ],
        ],
      ),
    );
  }

  Widget dateTimeButton({
    required String title,
    required String value,
    required IconData icon,
    required VoidCallback onTap,
  }) {
    final colorScheme = Theme.of(context).colorScheme;

    return Expanded(
      child: InkWell(
        onTap: onTap,
        borderRadius: BorderRadius.circular(15),
        child: Container(
          padding: const EdgeInsets.all(14),
          decoration: BoxDecoration(
            color: colorScheme.surface,
            borderRadius: BorderRadius.circular(15),
            border: Border.all(
              color: colorScheme.outlineVariant,
            ),
          ),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Icon(
                icon,
                color: primary,
                size: 22,
              ),
              const SizedBox(height: 10),
              Text(
                title,
                style: const TextStyle(
                  fontSize: 12,
                  color: Colors.grey,
                ),
              ),
              const SizedBox(height: 5),
              Text(
                value,
                style: TextStyle(
                  fontSize: 13,
                  fontWeight: FontWeight.w600,
                  color: colorScheme.onSurface,
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }

  Widget evidencePicker() {
    final colorScheme = Theme.of(context).colorScheme;
    final textColor = colorScheme.onSurface;

    return Column(
      children: [
        Container(
          width: double.infinity,
          padding: const EdgeInsets.all(17),
          decoration: BoxDecoration(
            color: colorScheme.surface,
            borderRadius: BorderRadius.circular(16),
            border: Border.all(
              color: const Color(0xFFBDA8F5),
            ),
          ),
          child: Column(
            children: [
              const Icon(
                Icons.cloud_upload_outlined,
                color: primary,
                size: 38,
              ),
              const SizedBox(height: 9),
              Text(
                'Attach Supporting Evidence',
                style: TextStyle(
                  color: textColor,
                  fontWeight: FontWeight.w600,
                ),
              ),
              const SizedBox(height: 5),
              const Text(
                'Select photos and videos from your device',
                textAlign: TextAlign.center,
                style: TextStyle(
                  color: Colors.grey,
                  fontSize: 12,
                ),
              ),
              const SizedBox(height: 16),
              Row(
                children: [
                  Expanded(
                    child: OutlinedButton.icon(
                      onPressed:
                          isPickingEvidence ? null : selectPhotos,
                      icon: const Icon(
                        Icons.photo_library_outlined,
                      ),
                      label: const Text('Add Photos'),
                      style: OutlinedButton.styleFrom(
                        foregroundColor: primary,
                        side: const BorderSide(
                          color: primary,
                        ),
                        padding: const EdgeInsets.symmetric(
                          vertical: 13,
                        ),
                      ),
                    ),
                  ),
                  const SizedBox(width: 10),
                  Expanded(
                    child: OutlinedButton.icon(
                      onPressed:
                          isPickingEvidence ? null : selectVideo,
                      icon: const Icon(
                        Icons.video_library_outlined,
                      ),
                      label: const Text('Add Video'),
                      style: OutlinedButton.styleFrom(
                        foregroundColor: primary,
                        side: const BorderSide(
                          color: primary,
                        ),
                        padding: const EdgeInsets.symmetric(
                          vertical: 13,
                        ),
                      ),
                    ),
                  ),
                ],
              ),
              if (isPickingEvidence) ...[
                const SizedBox(height: 12),
                const CircularProgressIndicator(
                  color: primary,
                  strokeWidth: 2,
                ),
              ],
            ],
          ),
        ),
        const SizedBox(height: 12),
        Row(
          children: [
            Expanded(
              child: evidenceCountCard(
                icon: Icons.photo,
                title: 'Photos',
                count: selectedPhotos.length,
                limit: 6,
              ),
            ),
            const SizedBox(width: 10),
            Expanded(
              child: evidenceCountCard(
                icon: Icons.videocam,
                title: 'Videos',
                count: selectedVideos.length,
                limit: 6,
              ),
            ),
          ],
        ),
        if (selectedPhotos.isNotEmpty) ...[
          const SizedBox(height: 18),
          sectionTitle('Selected Photos'),
          GridView.builder(
            shrinkWrap: true,
            physics: const NeverScrollableScrollPhysics(),
            itemCount: selectedPhotos.length,
            gridDelegate:
                const SliverGridDelegateWithFixedCrossAxisCount(
              crossAxisCount: 3,
              crossAxisSpacing: 10,
              mainAxisSpacing: 10,
            ),
            itemBuilder: (context, index) {
              final photo = selectedPhotos[index];

              return Stack(
                fit: StackFit.expand,
                children: [
                  ClipRRect(
                    borderRadius: BorderRadius.circular(12),
                    child: FutureBuilder(
                      future: photo.readAsBytes(),
                      builder: (context, snapshot) {
                        if (snapshot.connectionState ==
                            ConnectionState.waiting) {
                          return const Center(
                            child: CircularProgressIndicator(
                              color: primary,
                            ),
                          );
                        }

                        if (!snapshot.hasData) {
                          return const Icon(
                            Icons.broken_image_outlined,
                          );
                        }

                        return Image.memory(
                          snapshot.data!,
                          fit: BoxFit.cover,
                        );
                      },
                    ),
                  ),
                  Positioned(
                    top: 5,
                    right: 5,
                    child: removeButton(
                      onTap: () => removePhoto(index),
                    ),
                  ),
                ],
              );
            },
          ),
        ],
        if (selectedVideos.isNotEmpty) ...[
          const SizedBox(height: 18),
          sectionTitle('Selected Videos'),
          ...List.generate(selectedVideos.length, (index) {
            final video = selectedVideos[index];

            return Container(
              margin: const EdgeInsets.only(bottom: 9),
              padding: const EdgeInsets.all(12),
              decoration: BoxDecoration(
                color: colorScheme.surface,
                borderRadius: BorderRadius.circular(13),
                border: Border.all(
                  color: colorScheme.outlineVariant,
                ),
              ),
              child: Row(
                children: [
                  Container(
                    padding: const EdgeInsets.all(11),
                    decoration: BoxDecoration(
                      color: colorScheme.primaryContainer,
                      borderRadius: BorderRadius.circular(10),
                    ),
                    child: Icon(
                      Icons.play_circle_outline_rounded,
                      color: colorScheme.primary,
                      size: 28,
                    ),
                  ),
                  const SizedBox(width: 12),
                  Expanded(
                    child: Text(
                      video.name,
                      maxLines: 2,
                      overflow: TextOverflow.ellipsis,
                      style: TextStyle(
                        color: textColor,
                        fontSize: 12,
                        fontWeight: FontWeight.w600,
                      ),
                    ),
                  ),
                  IconButton(
                    onPressed: () => removeVideo(index),
                    icon: const Icon(
                      Icons.delete_outline_rounded,
                      color: Colors.red,
                    ),
                  ),
                ],
              ),
            );
          }),
        ],
      ],
    );
  }

  Widget evidenceCountCard({
    required IconData icon,
    required String title,
    required int count,
    required int limit,
  }) {
    final colorScheme = Theme.of(context).colorScheme;

    return Container(
      padding: const EdgeInsets.all(12),
      decoration: BoxDecoration(
        color: colorScheme.primaryContainer,
        borderRadius: BorderRadius.circular(13),
      ),
      child: Row(
        children: [
          Icon(
            icon,
            color: colorScheme.primary,
            size: 22,
          ),
          const SizedBox(width: 8),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  title,
                  style: TextStyle(
                    color: colorScheme.onPrimaryContainer,
                    fontSize: 12,
                  ),
                ),
                Text(
                  '$count / $limit selected',
                  style: TextStyle(
                    color: colorScheme.primary,
                    fontSize: 12,
                    fontWeight: FontWeight.bold,
                  ),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }

  Widget removeButton({
    required VoidCallback onTap,
  }) {
    return InkWell(
      onTap: onTap,
      child: Container(
        padding: const EdgeInsets.all(5),
        decoration: const BoxDecoration(
          color: Colors.black54,
          shape: BoxShape.circle,
        ),
        child: const Icon(
          Icons.close,
          color: Colors.white,
          size: 17,
        ),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final colorScheme = Theme.of(context).colorScheme;
    final textColor = colorScheme.onSurface;

    return Scaffold(
      backgroundColor: Theme.of(context).scaffoldBackgroundColor,
      appBar: AppBar(
        backgroundColor: Theme.of(context).scaffoldBackgroundColor,
        elevation: 0,
        title: Text(
          'Report an Incident',
          style: TextStyle(
            color: textColor,
            fontWeight: FontWeight.bold,
            fontSize: 19,
          ),
        ),
        leading: IconButton(
          onPressed: () => Navigator.pop(context),
          icon: Icon(
            Icons.arrow_back_rounded,
            color: textColor,
          ),
        ),
      ),
      body: Form(
        key: formKey,
        child: SingleChildScrollView(
          padding: const EdgeInsets.fromLTRB(20, 10, 20, 30),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Container(
                width: double.infinity,
                padding: const EdgeInsets.all(17),
                decoration: BoxDecoration(
                  gradient: const LinearGradient(
                    colors: [
                      Color(0xFF7047EB),
                      Color(0xFF9B7AF5),
                    ],
                  ),
                  borderRadius: BorderRadius.circular(20),
                ),
                child: const Row(
                  children: [
                    Icon(
                      Icons.shield_outlined,
                      color: Colors.white,
                      size: 35,
                    ),
                    SizedBox(width: 13),
                    Expanded(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(
                            'Your Voice Matters',
                            style: TextStyle(
                              color: Colors.white,
                              fontWeight: FontWeight.bold,
                              fontSize: 17,
                            ),
                          ),
                          SizedBox(height: 5),
                          Text(
                            'Provide accurate details to help authorities understand the incident.',
                            style: TextStyle(
                              color: Colors.white,
                              fontSize: 12,
                              height: 1.5,
                            ),
                          ),
                        ],
                      ),
                    ),
                  ],
                ),
              ),
              const SizedBox(height: 25),
              sectionTitle(
                'Incident Category',
                subtitle:
                    'Select the category that best describes the incident.',
              ),
              DropdownButtonFormField<String>(
                initialValue: selectedCategory,
                decoration: fieldDecoration(
                  hint: 'Select incident category',
                  icon: Icons.category_outlined,
                ),
                items: categories.map((category) {
                  return DropdownMenuItem(
                    value: category,
                    child: Text(category),
                  );
                }).toList(),
                onChanged: (value) {
                  setState(() {
                    selectedCategory = value;
                  });
                },
              ),
              const SizedBox(height: 22),
              sectionTitle('Incident Title'),
              TextFormField(
                controller: titleController,
                textCapitalization: TextCapitalization.sentences,
                decoration: fieldDecoration(
                  hint: 'Enter a short incident title',
                  icon: Icons.edit_note_rounded,
                ),
                validator: (value) {
                  if (value == null || value.trim().isEmpty) {
                    return 'Please enter an incident title.';
                  }
                  return null;
                },
              ),
              const SizedBox(height: 22),
              sectionTitle(
                'Incident Description',
                subtitle: 'Explain what happened in detail.',
              ),
              TextFormField(
                controller: descriptionController,
                maxLines: 5,
                minLines: 4,
                textCapitalization: TextCapitalization.sentences,
                decoration: fieldDecoration(
                  hint: 'Describe the incident...',
                  icon: Icons.description_outlined,
                ),
                validator: (value) {
                  if (value == null || value.trim().length < 10) {
                    return 'Please provide at least 10 characters.';
                  }
                  return null;
                },
              ),
              const SizedBox(height: 22),
              sectionTitle('Date & Time of Incident'),
              Row(
                children: [
                  dateTimeButton(
                    title: 'Incident Date',
                    value: incidentDate == null
                        ? 'Select date'
                        : '${incidentDate!.day}/${incidentDate!.month}/${incidentDate!.year}',
                    icon: Icons.calendar_month_outlined,
                    onTap: selectDate,
                  ),
                  const SizedBox(width: 12),
                  dateTimeButton(
                    title: 'Incident Time',
                    value: incidentTime == null
                        ? 'Select time'
                        : incidentTime!.format(context),
                    icon: Icons.access_time_rounded,
                    onTap: selectTime,
                  ),
                ],
              ),
              const SizedBox(height: 22),
              sectionTitle(
                'Incident Location',
                subtitle:
                    'Enter the location where the incident occurred.',
              ),
              TextFormField(
                controller: locationController,
                decoration: fieldDecoration(
                  hint: 'Enter area, street or landmark',
                  icon: Icons.location_on_outlined,
                ),
                validator: (value) {
                  if (value == null || value.trim().isEmpty) {
                    return 'Please enter the incident location.';
                  }
                  return null;
                },
              ),
              const SizedBox(height: 10),
              OutlinedButton.icon(
                onPressed: () {
                  showMessage(
                    'GPS location will be available after location integration.',
                  );
                },
                icon: const Icon(Icons.my_location_rounded),
                label: const Text('Use My Current Location'),
                style: OutlinedButton.styleFrom(
                  foregroundColor: primary,
                  side: const BorderSide(color: primary),
                  shape: RoundedRectangleBorder(
                    borderRadius: BorderRadius.circular(13),
                  ),
                ),
              ),
              const SizedBox(height: 22),
              sectionTitle(
                'Supporting Evidence',
                subtitle:
                    'You can attach up to 6 photos and 6 videos.',
              ),
              evidencePicker(),
              const SizedBox(height: 22),
              Container(
                padding: const EdgeInsets.all(16),
                decoration: BoxDecoration(
                  color: colorScheme.primaryContainer,
                  borderRadius: BorderRadius.circular(16),
                ),
                child: Row(
                  children: [
                    Icon(
                      Icons.visibility_off_outlined,
                      color: colorScheme.primary,
                      size: 27,
                    ),
                    const SizedBox(width: 12),
                    Expanded(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(
                            'Anonymous Reporting',
                            style: TextStyle(
                              color: colorScheme.onPrimaryContainer,
                              fontWeight: FontWeight.bold,
                            ),
                          ),
                          const SizedBox(height: 4),
                          const Text(
                            'Choose whether to submit this report anonymously.',
                            style: TextStyle(
                              color: Colors.grey,
                              fontSize: 11,
                            ),
                          ),
                        ],
                      ),
                    ),
                    Switch(
                      value: anonymousReport,
                      activeThumbColor: primary,
                      onChanged: (value) {
                        setState(() {
                          anonymousReport = value;
                        });
                      },
                    ),
                  ],
                ),
              ),
              const SizedBox(height: 25),
              SizedBox(
                width: double.infinity,
                height: 55,
                child: ElevatedButton.icon(
                  onPressed: submitReport,
                  icon: const Icon(Icons.send_rounded),
                  label: const Text(
                    'Submit Incident Report',
                    style: TextStyle(
                      fontSize: 15,
                      fontWeight: FontWeight.bold,
                    ),
                  ),
                  style: ElevatedButton.styleFrom(
                    backgroundColor: primary,
                    foregroundColor: Colors.white,
                    elevation: 0,
                    shape: RoundedRectangleBorder(
                      borderRadius: BorderRadius.circular(16),
                    ),
                  ),
                ),
              ),
              const SizedBox(height: 12),
              const Center(
                child: Text(
                  'Your information will be handled securely.',
                  style: TextStyle(
                    color: Colors.grey,
                    fontSize: 11,
                  ),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}