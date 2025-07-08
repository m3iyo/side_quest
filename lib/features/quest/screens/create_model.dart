import '../../../core/config/flutter_flow/flutter_flow_util.dart';

import 'create_widget.dart' show CreateWidget;

import 'package:flutter/material.dart';

class CreateModel extends FlutterFlowModel<CreateWidget> {
  ///  State fields for stateful widgets in this page.

  final unfocusNode = FocusNode();
  // State field(s) for Questname widget.
  FocusNode? questnameFocusNode;
  TextEditingController? questnameTextController;
  String? Function(BuildContext, String?)? questnameTextControllerValidator;
  // State field(s) for Description widget.
  FocusNode? descriptionFocusNode1;
  TextEditingController? descriptionTextController1;
  String? Function(BuildContext, String?)? descriptionTextController1Validator;
  // State field(s) for Description widget.
  FocusNode? descriptionFocusNode2;
  TextEditingController? descriptionTextController2;
  String? Function(BuildContext, String?)? descriptionTextController2Validator;
  // State field(s) for Description widget.
  FocusNode? descriptionFocusNode3;
  TextEditingController? descriptionTextController3;
  String? Function(BuildContext, String?)? descriptionTextController3Validator;
  // State field(s) for Description widget.
  FocusNode? descriptionFocusNode4;
  TextEditingController? descriptionTextController4;
  String? Function(BuildContext, String?)? descriptionTextController4Validator;

  @override
  void initState(BuildContext context) {}

  @override
  void dispose() {
    unfocusNode.dispose();
    questnameFocusNode?.dispose();
    questnameTextController?.dispose();

    descriptionFocusNode1?.dispose();
    descriptionTextController1?.dispose();

    descriptionFocusNode2?.dispose();
    descriptionTextController2?.dispose();

    descriptionFocusNode3?.dispose();
    descriptionTextController3?.dispose();

    descriptionFocusNode4?.dispose();
    descriptionTextController4?.dispose();
  }
}


